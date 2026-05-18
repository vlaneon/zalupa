import React, { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import Header from './Header'

const Profile = () => {
    const navigate = useNavigate()
    const [userData, setUserData] = useState(null)
    const [cartItems, setCartItems] = useState([])
    const [orders, setOrders] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [activeTab, setActiveTab] = useState('profile')
    const [showOrderModal, setShowOrderModal] = useState(false)
    const [promo, setPromo] = useState('')
    const [selectedAddress, setSelectedAddress] = useState('')
    const [selectedPayment, setSelectedPayment] = useState('')
    const [orderStatus, setOrderStatus] = useState(null)
    const token = localStorage.getItem('token')

    const addresses = [
        'АЦ "Sky City" — АЛЕУТСКАЯ 45',
        'Енисейская — ул.Енисейская, 23Д,К2',
        'Офис Сбербанк — ул.ФОНТАННАЯ, 18',
    ]

    useEffect(() => {
        if (!token) { navigate('/login'); return }
        fetchProfile()
        fetchCart()
        fetchOrders()
    }, [token])

    const location = useLocation()

    useEffect(() => {
        if (!token) { navigate('/login'); return }
        if (location.state?.tab) {
            setActiveTab(location.state.tab)
        }
        fetchProfile()
        fetchCart()
        fetchOrders()
    }, [token])

    const fetchProfile = async () => {
        try {
            const r = await fetch('http://127.0.0.1:8000/api/profile/', {
                headers: { 'Authorization': `Token ${token}` }
            })
            if (r.ok) setUserData(await r.json())
        } catch (err) {}
    }

    const fetchCart = async () => {
        try {
            const r = await fetch('http://127.0.0.1:8000/api/cart/', {
                headers: { 'Authorization': `Token ${token}` }
            })
            if (r.ok) {
                const data = await r.json()
                console.log('КОРЗИНА:', data)
                setCartItems(data)
            }
        } catch (err) {}
        finally { setIsLoading(false) }
    }

    const fetchOrders = async () => {
        try {
            const r = await fetch('http://127.0.0.1:8000/api/orders/history/', {
                headers: { 'Authorization': `Token ${token}` }
            })
            if (r.ok) setOrders(await r.json())
        } catch (err) {}
    }

    const updateCartItem = async (itemId, quantity) => {
        try {
            await fetch(`http://127.0.0.1:8000/api/cart/${itemId}/`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Token ${token}` },
                body: JSON.stringify({ quantity })
            })
            fetchCart()
        } catch (err) {}
    }

    const removeFromCart = async (itemId) => {
        try {
            await fetch(`http://127.0.0.1:8000/api/cart/${itemId}/`, {
                method: 'DELETE',
                headers: { 'Authorization': `Token ${token}` }
            })
            fetchCart()
        } catch (err) {}
    }

    const createOrder = async () => {
        if (!selectedAddress || !selectedPayment) {
            alert('Выберите адрес и способ оплаты')
            return
        }
        try {
            const r = await fetch('http://127.0.0.1:8000/api/orders/create/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Token ${token}` },
                body: JSON.stringify({ address: selectedAddress, payment: selectedPayment, promo })
            })
            const data = await r.json()
            if (r.ok) {
                setOrderStatus(data)
                setShowOrderModal(true)
                fetchCart()
                fetchOrders()
            } else {
                alert(data.error)
            }
        } catch (err) {
            alert('Ошибка')
        }
    }

    const formatAddons = (addons) => {
        if (!addons || Object.keys(addons).length === 0) return null
        return (
            <div className='text-xs text-gray-400 mt-1 flex flex-wrap gap-x-3 gap-y-1'>
                {Object.entries(addons).map(([key, val]) => {
                    if (typeof val === 'boolean' && val) {
                        return <span key={key}>• {key}</span>
                    }
                    if (typeof val === 'object' && val !== null) {
                        const selected = Object.entries(val).filter(([_, v]) => v > 0)
                        if (selected.length > 0) {
                            return <span key={key}>• {key}: {selected.map(([k, v]) => `${k}${v > 1 ? `×${v}` : ''}`).join(', ')}</span>
                        }
                    }
                    if (typeof val === 'number' && val > 0) {
                        return <span key={key}>• {key}: {val} порц.</span>
                    }
                    return null
                })}
            </div>
        )
    }

    if (isLoading) return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="text-2xl text-[#735751]">Загрузка...</div>
        </div>
    )

    return (
        <div className='font-BonaNova min-h-screen bg-[#f5f0ee] p-4'>
            <Header />

            <div className='max-w-4xl mx-auto mt-28'>
                <div className='flex gap-4 mb-8'>
                    {['profile', 'cart', 'orders'].map(tab => (
                        <button key={tab} onClick={() => setActiveTab(tab)}
                            className={`px-6 py-2 rounded-[10px] text-lg transition ${activeTab === tab ? 'bg-[#735751] text-white' : 'bg-white text-[#735751]'}`}>
                            {tab === 'profile' ? 'Профиль' : tab === 'cart' ? `Корзина (${cartItems.length})` : 'История заказов'}
                        </button>
                    ))}
                </div>

                {activeTab === 'profile' && (
                    <div className='bg-white rounded-[20px] p-8 shadow-lg'>
                        <h2 className='text-3xl font-bold text-[#735751] mb-6'>Личные данные</h2>
                        {userData && (
                            <div className='space-y-4'>
                                <div><label className='text-gray-500 text-sm'>Имя</label><p className='text-lg text-[#735751] font-medium'>{userData.first_name || 'Не указано'}</p></div>
                                <div><label className='text-gray-500 text-sm'>Имя пользователя</label><p className='text-lg text-[#735751] font-medium'>{userData.username}</p></div>
                                <div><label className='text-gray-500 text-sm'>Email</label><p className='text-lg text-[#735751] font-medium'>{userData.email}</p></div>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'cart' && (
                    <div className='bg-white rounded-[20px] p-8 shadow-lg'>
                        <h2 className='text-3xl font-bold text-[#735751] mb-6'>Корзина</h2>
                        {cartItems.length === 0 ? (
                            <p className='text-gray-500 text-lg'>Корзина пуста</p>
                        ) : (
                            <>
                                {cartItems.map(item => (
                                    <div key={item.id} className='flex items-center justify-between border-b border-gray-200 pb-4 mb-4'>
                                        <div>
                                            <h3 className='text-lg font-medium text-[#735751]'>{item.product.name}</h3>
                                            <p className='text-gray-500'>{item.product.price} ₽ × {item.quantity}</p>
                                            {formatAddons(item.addons)}
                                        </div>
                                        <div className='flex items-center gap-4'>
                                            <p className='text-lg font-bold text-[#735751]'>{item.total_price} ₽</p>
                                            <div className='flex items-center gap-2'>
                                                <button onClick={() => updateCartItem(item.id, item.quantity - 1)} className='w-8 h-8 bg-gray-100 rounded-full'>-</button>
                                                <span className='w-8 text-center'>{item.quantity}</span>
                                                <button onClick={() => updateCartItem(item.id, item.quantity + 1)} className='w-8 h-8 bg-gray-100 rounded-full'>+</button>
                                            </div>
                                            <button onClick={() => removeFromCart(item.id)} className='text-red-500 hover:text-red-700'>Удалить</button>
                                        </div>
                                    </div>
                                ))}
                                <div className='text-right text-2xl font-bold text-[#735751] mb-6'>
                                    Итого: {cartItems.reduce((sum, item) => sum + Number(item.total_price), 0)} ₽
                                </div>

                                <div className='space-y-4 mb-6'>
                                    <div>
                                        <label className='block text-[#735751] font-bold mb-2'>Адрес кофейни:</label>
                                        <select value={selectedAddress} onChange={e => setSelectedAddress(e.target.value)}
                                            className='w-full p-3 border-2 border-gray-200 rounded-[10px]'>
                                            <option value=''>Выберите адрес</option>
                                            {addresses.map(a => <option key={a} value={a}>{a}</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label className='block text-[#735751] font-bold mb-2'>Способ оплаты:</label>
                                        <select value={selectedPayment} onChange={e => setSelectedPayment(e.target.value)}
                                            className='w-full p-3 border-2 border-gray-200 rounded-[10px]'>
                                            <option value=''>Выберите способ</option>
                                            <option value='card'>Картой онлайн</option>
                                            <option value='cash'>Наличными при получении</option>
                                            <option value='sbp'>СБП</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className='block text-[#735751] font-bold mb-2'>Промокод:</label>
                                        <input type='text' value={promo} onChange={e => setPromo(e.target.value)}
                                            placeholder='Введите промокод' className='w-full p-3 border-2 border-gray-200 rounded-[10px]' />
                                        <p className='text-xs text-gray-400 mt-1'>Доступны: ERA10 (10%), ERA20 (20%)</p>
                                    </div>
                                </div>

                                <button onClick={createOrder} className='w-full bg-[#735751] text-white py-3 rounded-[15px] text-xl font-bold hover:bg-[#8B6B61] transition'>
                                    Оформить заказ
                                </button>
                            </>
                        )}
                    </div>
                )}

                {activeTab === 'orders' && (
                    <div className='bg-white rounded-[20px] p-8 shadow-lg'>
                        <h2 className='text-3xl font-bold text-[#735751] mb-6'>История заказов</h2>
                        {orders.length === 0 ? (
                            <p className='text-gray-500 text-lg'>Нет заказов</p>
                        ) : (
                            orders.map(order => (
                                <div key={order.id} className='border-b border-gray-200 pb-4 mb-4'>
                                    <div className='flex justify-between items-center'>
                                        <div>
                                            <p className='font-bold text-[#735751]'>Заказ #{order.id}</p>
                                            <p className='text-sm text-gray-500'>{order.created_at}</p>
                                        </div>
                                        <div className='text-right'>
                                            <p className='font-bold text-[#735751]'>{order.total} ₽</p>
                                            <span className={`text-sm px-3 py-1 rounded-full ${
                                                order.status_code === 'accepted' ? 'bg-yellow-100 text-yellow-800' :
                                                order.status_code === 'preparing' ? 'bg-blue-100 text-blue-800' :
                                                order.status_code === 'ready' ? 'bg-green-100 text-green-800' :
                                                'bg-gray-100 text-gray-800'
                                            }`}>{order.status}</span>
                                        </div>
                                    </div>
                                    <p className='text-sm text-gray-400 mt-1'>{order.address}</p>
                                </div>
                            ))
                        )}
                    </div>
                )}
            </div>

            {showOrderModal && orderStatus && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setShowOrderModal(false)}>
                    <div className="bg-white rounded-[30px] max-w-md w-full p-8 text-center" onClick={e => e.stopPropagation()}>
                        <div className="text-5xl mb-4">✅</div>
                        <h3 className="text-2xl font-bold text-[#735751] mb-2">Заказ принят!</h3>
                        <p className="text-gray-500 mb-1">Номер заказа: #{orderStatus.order_id}</p>
                        <p className="text-gray-500 mb-1">Сумма: {orderStatus.total} ₽</p>
                        <p className="text-gray-500 mb-4">Статус: {orderStatus.status}</p>
                        <p className="text-sm text-gray-400">Ожидайте готовности ~15 минут</p>
                        <button onClick={() => setShowOrderModal(false)} className="mt-6 bg-[#735751] text-white px-8 py-3 rounded-[15px] font-bold hover:bg-[#8B6B61] transition">
                            OK
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Profile