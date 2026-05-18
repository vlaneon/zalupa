import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import overlayImg from '../img/overlay.svg'
import espressoImg from '../img/эспрессо.jpeg'
import lungoImg from '../img/лунго.jpeg'
import filterImg from '../img/филтр кофе.jpeg'
import americanoImg from '../img/американо.jpeg'
import latteImg from '../img/латте.jpeg'
import cappuccinoImg from '../img/капуч.jpeg'
import flatwhiteImg from '../img/флэтуайт.jpeg'
import rafImg from '../img/раф.jpeg'
import bumbleImg from '../img/бамбл карамел.jpeg'
import espressotonicImg from '../img/эспрессо тоник.jpeg'
import matchaImg from '../img/матча классический.jpeg'

const drinks = [
    {
        id: 'espresso',
        name: 'Эспрессо',
        latin: 'Espresso',
        text: 'Основа всех кофейных напитков. Маленький, крепкий, насыщенный. Готовится под давлением 9 бар при температуре 90-95°C за 25-30 секунд. Идеальный эспрессо имеет золотистую пенку — "крема". Появился в Италии в 1901 году благодаря изобретателю Луиджи Беццера, который создал первую эспрессо-машину.',
        details: 'Объём: 30мл\nКофеин: 63мг\nДавление: 9 бар\nВремя экстракции: 25-30с\nРодина: Италия, 1901',
        image: espressoImg,
        imageRight: true
    },
    {
        id: 'lungo',
        name: 'Лунго',
        latin: 'Lungo',
        text: 'Лунго — это эспрессо с удлинённой экстракцией. Через ту же порцию кофе пропускают больше воды (60мл вместо 30). Результат — менее концентрированный, но более горький напиток. В Италии лунго популярен как утренний кофе — не такой крепкий как эспрессо, но бодрящий.',
        details: 'Объём: 60мл\nКофеин: 80мг\nВремя экстракции: 45-60с\nРодина: Италия',
        image: lungoImg,
        imageRight: false
    },
    {
        id: 'filter',
        name: 'Фильтр-кофе',
        latin: 'Filter Coffee',
        text: 'Самый популярный способ заваривания кофе в мире. Горячая вода медленно проходит через молотый кофе, удерживаемый бумажным или тканевым фильтром. Получается чистый, мягкий напиток без осадка и горечи. Изобретён в Германии в 1908 году Мелиттой Бентц.',
        details: 'Объём: 200-400мл\nКофеин: 95-200мг\nСпособ: пролив\nРодина: Германия, 1908',
        image: filterImg,
        imageRight: true
    },
    {
        id: 'americano',
        name: 'Американо',
        latin: 'Americano',
        text: 'Легендарный напиток, придуманный американскими солдатами в Италии во время Второй мировой войны. Чтобы получить привычный по крепости кофе, они разбавляли итальянский эспрессо горячей водой. Сегодня американо — один из самых заказываемых напитков в мире.',
        details: 'Объём: 120-200мл\nКофеин: 63-126мг\nПроисхождение: Вторая мировая\nОсобенность: эспрессо + вода',
        image: americanoImg,
        imageRight: false
    },
    {
        id: 'latte',
        name: 'Латте',
        latin: 'Latte',
        text: 'Нежный кофейно-молочный напиток. Эспрессо с большим количеством горячего молока и лёгкой пенкой. В Италии "caffè latte" традиционно готовят дома на завтрак. Мировую популярность латте получил благодаря американским кофейням в 1980-х годах.',
        details: 'Объём: 250-400мл\nКофеин: 63мг\nСоотношение: 1:3 кофе/молоко\nПопулярность: мировой бестселлер',
        image: latteImg,
        imageRight: true
    },
    {
        id: 'cappuccino',
        name: 'Капучино',
        latin: 'Cappuccino',
        text: 'Классика итальянского завтрака. Равные части эспрессо, горячего молока и густой молочной пенки. Назван в честь монахов-капуцинов — цвет напитка напоминает коричневые рясы монахов. Традиционно в Италии капучино пьют только до полудня.',
        details: 'Объём: 150-180мл\nКофеин: 63мг\nСоотношение: 1:1:1\nПравило: только до 12:00',
        image: cappuccinoImg,
        imageRight: false
    },
    {
        id: 'flatwhite',
        name: 'Флэт Уайт',
        latin: 'Flat White',
        text: 'Австралийское изобретение, покорившее мир. Двойной эспрессо с бархатистым микромолоком. Меньше пены, чем в капучино, больше кофейного вкуса. Идеально сбалансированный напиток для тех, кто ценит чистый вкус кофе с мягкой сливочностью.',
        details: 'Объём: 150-200мл\nКофеин: 126мг\nПена: микропена\nРодина: Австралия, 1980-е',
        image: flatwhiteImg,
        imageRight: true
    },
    {
        id: 'raf',
        name: 'Раф',
        latin: 'Raf Coffee',
        text: 'Единственный кофейный напиток, изобретённый в России. В 1996 году в московской кофейне "Кофе Бин" постоянный гость Рафаэль попросил сделать ему "что-то вкусное". Бариста смешал эспрессо, сливки и ванильный сахар, взбив всё паром. Так родился легендарный Раф.',
        details: 'Объём: 300-400мл\nКофеин: 63мг\nРодина: Москва, 1996\nОсобенность: взбитые сливки',
        image: rafImg,
        imageRight: false
    },
    {
        id: 'bumble',
        name: 'Бамбл',
        latin: 'Bumble Coffee',
        text: 'Освежающий кофейный коктейль на основе эспрессо и апельсинового сока. Цитрусовая кислинка неожиданно гармонирует с кофейной глубиной. Особенно популярен в жарких странах — Таиланде, Вьетнаме, на Ближнем Востоке. Подаётся со льдом.',
        details: 'Объём: 250-350мл\nКофеин: 63мг\nОснова: эспрессо + апельсин\nПопулярен: Юго-Восточная Азия',
        image: bumbleImg,
        imageRight: true
    },
    {
        id: 'espressotonic',
        name: 'Эспрессо Тоник',
        latin: 'Espresso Tonic',
        text: 'Скандинавский тренд: эспрессо с тоником и льдом. Горьковато-сладкий тоник подчёркивает фруктовые ноты эспрессо. Красивый слоистый эффект делает напиток не только вкусным, но и эффектным. Идеален для жарких летних дней.',
        details: 'Объём: 250-350мл\nКофеин: 63мг\nОснова: эспрессо + тоник\nРодина: Скандинавия',
        image: espressotonicImg,
        imageRight: false
    },
    {
        id: 'matchaclassic',
        name: 'Матча Классический',
        latin: 'Matcha Classic',
        text: 'Традиционный японский чай матча — перемолотые в нежнейшую пудру листья тенча. Взбивается бамбуковым венчиком тясян в горячей воде. Используется в японской чайной церемонии с XII века. Богат антиоксидантами и L-теанином.',
        details: 'Температура: 80°C\nФорма: порошок\nРодина: Япония\nЦеремония: ча-но-ю',
        image: matchaImg,
        imageRight: true
    },
]

const HistoryDrinks = () => {
    const location = useLocation()
    const navigate = useNavigate()
    const scrollTo = location.state?.scrollTo
    const token = localStorage.getItem('token')
    const [showTopBtn, setShowTopBtn] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setShowTopBtn(window.scrollY > 500)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const scrollToBottom = () => {
        document.getElementById('drinks-footer')?.scrollIntoView({ behavior: 'smooth' })
    }

    const goToMenu = () => {
        if (!token) {
            if (window.confirm('Войдите в аккаунт для доступа к меню')) {
                navigate('/login')
            }
        } else {
            navigate('/menu')
        }
    }

    useEffect(() => {
        if (scrollTo) {
            setTimeout(() => {
                const el = document.getElementById(scrollTo)
                if (el) {
                    el.scrollIntoView({ behavior: 'smooth', block: 'center' })
                }
            }, 300)
        } else {
            window.scrollTo(0, 0)
        }
    }, [scrollTo])

    return (
        <div>
            <Header />
            
            {/* Фиксированная кнопка сбоку */}
            {showTopBtn && (
                <button
                    onClick={scrollToBottom}
                    className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-[#735751] text-white rounded-full shadow-2xl flex items-center justify-center text-3xl hover:bg-[#8B6B61] transition-all duration-300 animate-bounce"
                    title="К заказу"
                >
                    ↓
                </button>
            )}
            
            <div className="font-KyivSans relative">
                <img 
                    src={overlayImg} 
                    alt="" 
                    className="fixed inset-0 w-full h-full object-cover opacity-20 pointer-events-none z-0 mix-blend-screen"
                />
                
                <h2 className="text-5xl md:text-6xl font-bold text-center text-[#735751] py-40 bg-[#E7D7C1] uppercase relative z-10">
                    История напитков
                </h2>
                
                {drinks.map((drink, index) => (
                    <div 
                        key={drink.id}
                        id={drink.id}
                        className={`flex flex-col md:flex-row min-h-screen relative ${drink.imageRight ? 'md:flex-row' : 'md:flex-row-reverse'} ${index % 2 === 0 ? 'bg-white' : 'bg-[#735751]'}`}
                    >
                        <div className="w-full md:w-1/2 h-[50vh] md:h-auto">
                            <img 
                                src={drink.image} 
                                alt={drink.name} 
                                className="w-full h-full object-cover"
                            />
                        </div>
                        
                        <div className={`w-full md:w-1/2 flex flex-col justify-center p-8 md:p-16 ${index % 2 === 0 ? 'text-[#735751]' : 'text-white'}`}>
                            <h3 className="text-5xl md:text-5xl font-bold mb-2">
                                {drink.name}
                            </h3>
                            <p className={`text-2xl italic mb-6 ${index % 2 === 0 ? 'text-[#A78A7F]' : 'text-[#E7D7C1]/70'}`}>
                                {drink.latin}
                            </p>
                            <p className="text-3xl leading-relaxed mb-8">
                                {drink.text}
                            </p>
                            <div className={`text-xl whitespace-pre-line leading-relaxed ${index % 2 === 0 ? 'text-[#735751]/60' : 'text-white/40'}`}>
                                {drink.details}
                            </div>
                        </div>
                    </div>
                ))}
                
                {/* Кнопки внизу */}
                <div id="drinks-footer" className="flex justify-center gap-6 py-20 bg-[#E7D7C1] relative z-10">
                    <button
                        onClick={() => navigate('/history')}
                        className="bg-[#735751] text-white px-12 py-5 rounded-[50px] text-2xl font-bold hover:bg-[#8B6B61] transition duration-300 shadow-lg"
                    >
                        ← Вернуться назад
                    </button>
                    <button
                        onClick={goToMenu}
                        className="bg-white text-[#735751] px-12 py-5 rounded-[50px] text-2xl font-bold hover:bg-[#f5f0ee] transition duration-300 shadow-lg"
                    >
                        Сделать заказ
                    </button>
                </div>
            </div>
            
            <Footer />
        </div>
    )
}

export default HistoryDrinks