import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import historyBg2 from '../img/overlay.svg'
import cup from '../img/cup.png'

const coffeeTypes = [
    {
        name: 'Арабика',
        latin: 'Coffea arabica',
        description: 'Королева кофе. Самый популярный сорт, занимающий 70% мирового производства. Обладает мягким, сладковатым вкусом с нотами фруктов, ягод и шоколада. Содержит меньше кофеина чем робуста. Произрастает на высоте 600-2200 метров. Требовательна к климату и почве.',
        popularity: '70% мирового производства',
        origin: 'Эфиопия, Колумбия, Бразилия',
        taste: 'Фруктовый, мягкий'
    },
    {
        name: 'Робуста',
        latin: 'Coffea canephora',
        description: 'Крепкий и выносливый сорт. Содержит в 2 раза больше кофеина чем арабика. Вкус более горький и резкий, с землистыми и ореховыми нотами. Устойчива к болезням и высокой температуре. Используется в эспрессо-смесях для плотной пенки и в растворимом кофе.',
        popularity: '30% мирового производства',
        origin: 'Вьетнам, Бразилия, Индонезия',
        taste: 'Горький, землистый'
    },
    {
        name: 'Либерика',
        latin: 'Coffea liberica',
        description: 'Редкий гигант кофейного мира. Деревья вырастают до 18 метров в высоту. Зёрна крупнее арабики и робусты. Вкус уникальный — с дымными, древесными и цветочными нотами. Часто используется в премиальных смесях для придания глубины вкуса.',
        popularity: 'Менее 1%',
        origin: 'Западная Африка, Филиппины',
        taste: 'Дымный, цветочный'
    },
    {
        name: 'Типика',
        latin: 'Typica',
        description: 'Прародитель большинства современных сортов арабики. Первый сорт, вывезенный из Эфиопии в Йемен. Обладает чистым, сладким вкусом с мягкой кислинкой. Низкая урожайность, но превосходное качество зерна.',
        popularity: 'Основа многих сортов',
        origin: 'Эфиопия → Йемен',
        taste: 'Чистый, сладкий'
    },
    {
        name: 'Бурбон',
        latin: 'Bourbon',
        description: 'Мутация типики с острова Бурбон (ныне Реюньон). Более сладкий и комплексный вкус чем у типики. Даёт на 20-30% больше урожая. Яркие ноты карамели, ванили и спелых фруктов. Основа для многих латиноамериканских сортов.',
        popularity: 'Широко распространён',
        origin: 'Остров Реюньон, Латинская Америка',
        taste: 'Карамельный, фруктовый'
    },
    {
        name: 'Катурра',
        latin: 'Caturra',
        description: 'Карликовая мутация бурбона. Компактные деревья позволяют плотную посадку и высокую урожайность. Вкус яркий, с цитрусовой кислинкой и лёгким телом. Популярен в Колумбии и Центральной Америке.',
        popularity: 'Популярен в Америке',
        origin: 'Бразилия, Колумбия',
        taste: 'Цитрусовый, лёгкий'
    },
    {
        name: 'Гейша',
        latin: 'Geisha',
        description: 'Самый дорогой и престижный сорт кофе в мире. Родом из эфиопской деревни Геша. Прославилась в Панаме. Невероятно сложный вкус с нотами жасмина, бергамота, тропических фруктов. На аукционах цена достигает $1000+ за фунт.',
        popularity: 'Премиум сегмент',
        origin: 'Эфиопия, Панама',
        taste: 'Жасмин, бергамот, фрукты'
    }
]

const HistorySection2 = () => {
    const navigate = useNavigate()
    const [current, setCurrent] = useState(0)
    const [rotation, setRotation] = useState(0)

    const next = () => {
        setCurrent((prev) => (prev + 1) % coffeeTypes.length)
        setRotation(prev => prev + (360 / coffeeTypes.length))
    }

    const prev = () => {
        setCurrent((prev) => (prev - 1 + coffeeTypes.length) % coffeeTypes.length)
        setRotation(prev => prev - (360 / coffeeTypes.length))
    }

    const coffee = coffeeTypes[current]

    return (
        <div className="relative w-full font-KyivSans">
            <img src={historyBg2} alt="" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-[#735751]/80" />
            
            <div className="relative z-10 max-w-5xl mx-auto px-4 py-32">
                <h2 className="text-white text-5xl md:text-6xl font-bold mb-16 text-center uppercase">Сорта кофе</h2>
                
                <div className="flex flex-col items-center">
                    <div className="relative mb-8">
                        <img 
                            src={cup} 
                            alt="Coffee Cup" 
                            className="w-72 h-72 object-contain cursor-pointer transition-transform duration-700 ease-out drop-shadow-2xl"
                            style={{ transform: `rotate(${rotation}deg)` }}
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-[#E7D7C1] text-xl font-bold drop-shadow-lg text-center px-4">{coffee.name}</span>
                        </div>
                    </div>
                    
                    <p className="text-[#E7D7C1] text-2xl italic mb-6">{coffee.latin}</p>
                    
                    <div className="flex items-center gap-6 mb-10 w-full max-w-4xl">
                        <button onClick={prev} className="w-14 h-14 bg-white rounded-full shadow-lg flex items-center justify-center text-3xl text-[#735751] hover:bg-[#735751] hover:text-white transition-all flex-shrink-0">
                            ‹
                        </button>
                        
                        <div className="text-center flex-1">
                            <p className="text-white text-xl leading-relaxed">{coffee.description}</p>
                        </div>
                        
                        <button onClick={next} className="w-14 h-14 bg-white rounded-full shadow-lg flex items-center justify-center text-3xl text-[#735751] hover:bg-[#735751] hover:text-white transition-all flex-shrink-0">
                            ›
                        </button>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 w-full max-w-2xl mb-12">
                        <div className="bg-white/10 backdrop-blur-sm rounded-[20px] p-5 text-white border border-white/20 text-center">
                            <p className="text-[#E7D7C1] text-lg mb-2">Распространённость</p>
                            <p className="text-2xl font-bold">{coffee.popularity}</p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-sm rounded-[20px] p-5 text-white border border-white/20 text-center">
                            <p className="text-[#E7D7C1] text-lg mb-2">Происхождение</p>
                            <p className="text-2xl font-bold">{coffee.origin}</p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-sm rounded-[20px] p-5 text-white border border-white/20 text-center">
                            <p className="text-[#E7D7C1] text-lg mb-2">Вкус</p>
                            <p className="text-2xl font-bold">{coffee.taste}</p>
                        </div>
                    </div>
                    
                    <button
                        onClick={() => window.location.href = '/history/drinks'}
                        className="bg-[#E7D7C1] text-[#735751] px-12 py-5 rounded-[50px] text-2xl font-bold hover:bg-white transition duration-300 shadow-lg"
                    >
                        История наших напитков
                    </button>
                </div>
            </div>
        </div>
    )
}

export default HistorySection2