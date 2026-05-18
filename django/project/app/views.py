from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny, IsAdminUser
from rest_framework.response import Response
from rest_framework.authtoken.models import Token
from django.contrib.auth import authenticate
from django.utils import timezone
from .models import User, Product, CartItem, Order
from .serializers import (
    UserRegisterSerializer,
    UserLoginSerializer,
    UserSerializer,
    ProductSerializer,
    CartItemSerializer
)


# Регистрация
@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):
    serializer = UserRegisterSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        token, _ = Token.objects.get_or_create(user=user)
        return Response({
            'token': token.key,
            'user': UserSerializer(user).data
        }, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# Логин
@api_view(['POST'])
@permission_classes([AllowAny])
def login(request):
    serializer = UserLoginSerializer(data=request.data)
    if serializer.is_valid():
        email = serializer.validated_data['email']
        password = serializer.validated_data['password']
        
        try:
            users = User.objects.filter(email=email)
            user = None
            for u in users:
                user = authenticate(username=u.username, password=password)
                if user:
                    break
        except User.DoesNotExist:
            user = None
        
        if user:
            token, _ = Token.objects.get_or_create(user=user)
            return Response({
                'token': token.key,
                'user': UserSerializer(user).data
            })
        return Response({'error': 'Неверный email или пароль'}, status=status.HTTP_401_UNAUTHORIZED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# Профиль пользователя
@api_view(['GET', 'PUT'])
@permission_classes([IsAuthenticated])
def profile(request):
    if request.method == 'GET':
        serializer = UserSerializer(request.user)
        return Response(serializer.data)
    elif request.method == 'PUT':
        serializer = UserSerializer(request.user, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# Список продуктов
@api_view(['GET'])
@permission_classes([AllowAny])
def product_list(request):
    products = Product.objects.filter(available=True)
    serializer = ProductSerializer(products, many=True)
    return Response(serializer.data)


# Корзина пользователя
@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def cart(request):
    if request.method == 'GET':
        cart_items = CartItem.objects.filter(user=request.user)
        serializer = CartItemSerializer(cart_items, many=True)
        return Response(serializer.data)
    
    elif request.method == 'POST':
        product_id = request.data.get('product_id')
        quantity = request.data.get('quantity', 1)
        addons_data = request.data.get('addons', {})
        
        try:
            product = Product.objects.get(id=product_id)
        except Product.DoesNotExist:
            return Response({'error': 'Товар не найден'}, status=404)
        
        # Проверяем, есть ли уже такой же товар с такими же добавками
        existing = CartItem.objects.filter(
            user=request.user,
            product=product,
            addons=addons_data
        ).first()
        
        if existing:
            existing.quantity += quantity
            existing.save()
            serializer = CartItemSerializer(existing)
            return Response(serializer.data)
        else:
            cart_item = CartItem.objects.create(
                user=request.user,
                product=product,
                quantity=quantity,
                addons=addons_data
            )
            serializer = CartItemSerializer(cart_item)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# Обновление/удаление элемента корзины
@api_view(['PUT', 'DELETE'])
@permission_classes([IsAuthenticated])
def cart_item(request, item_id):
    try:
        cart_item = CartItem.objects.get(id=item_id, user=request.user)
    except CartItem.DoesNotExist:
        return Response({'error': 'Товар не найден'}, status=status.HTTP_404_NOT_FOUND)
    
    if request.method == 'PUT':
        quantity = request.data.get('quantity', 1)
        addons_data = request.data.get('addons', None)
        if quantity > 0:
            cart_item.quantity = quantity
            if addons_data is not None:
                cart_item.addons = addons_data
            cart_item.save()
            serializer = CartItemSerializer(cart_item)
            return Response(serializer.data)
        else:
            cart_item.delete()
            return Response({'message': 'Товар удален из корзины'})
    
    elif request.method == 'DELETE':
        cart_item.delete()
        return Response({'message': 'Товар удален из корзины'})


# Создание заказа
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_order(request):
    user = request.user
    cart_items = CartItem.objects.filter(user=user)
    if not cart_items.exists():
        return Response({'error': 'Корзина пуста'}, status=400)
    
    total = sum(item.total_price for item in cart_items)
    promo = request.data.get('promo', '')
    address = request.data.get('address', '')
    payment = request.data.get('payment', '')
    
    if promo == 'ERA10':
        total = total * 0.9
    elif promo == 'ERA20':
        total = total * 0.8
    
    order = Order.objects.create(
        user=user,
        total_price=total,
        address=address,
        payment=payment,
        promo=promo
    )
    order.items.set(cart_items)
    cart_items.delete()
    
    return Response({
        'order_id': order.id,
        'status': order.get_status_display(),
        'total': str(total)
    })


# История заказов
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def order_history(request):
    orders = Order.objects.filter(user=request.user).order_by('-created_at')
    data = []
    for order in orders:
        data.append({
            'id': order.id,
            'status': order.get_status_display(),
            'status_code': order.status,
            'total': str(order.total_price),
            'address': order.address,
            'payment': order.payment,
            'created_at': order.created_at.strftime('%d.%m.%Y %H:%M'),
            'ready_at': order.ready_at.strftime('%d.%m.%Y %H:%M') if order.ready_at else None,
        })
    return Response(data)


# Обновление статуса заказа (админ)
@api_view(['PUT'])
@permission_classes([IsAdminUser])
def update_order_status(request, order_id):
    try:
        order = Order.objects.get(id=order_id)
    except Order.DoesNotExist:
        return Response({'error': 'Заказ не найден'}, status=404)
    
    new_status = request.data.get('status')
    if new_status in dict(Order.STATUS_CHOICES):
        order.status = new_status
        if new_status == 'ready':
            order.ready_at = timezone.now()
        order.save()
        return Response({'status': order.get_status_display()})
    return Response({'error': 'Неверный статус'}, status=400)


# Слайдер
@api_view(['GET'])
def slider_products(request):
    products = Product.objects.filter(available=True)
    serializer = ProductSerializer(products, many=True)
    return Response(serializer.data)