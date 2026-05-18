import React, { useState } from 'react'
import Header from './Header'
import Footer from './Footer'
import MenuSection from './MenuSection'
import menuclassicbg from '../img/1.jpeg'
import menuicebg from '../img/2.jpeg'
import menumatchabg from '../img/3.jpeg'
import menuauthorbg from '../img/3.jpeg'
import menufoodbg from '../img/4.jpeg'
import menudessertbg from '../img/4.jpeg'
// import menuclassicbg from '../img/menubg1.svg'
// import menuicebg from '../img/menubg2.svg'
// import menumatchabg from '../img/menubg2.svg'
// import menuauthorbg from '../img/menubg3.png'
// import menufoodbg from '../img/menubg4.svg'
// import menudessertbg from '../img/menubg4.svg'

const categories = [
    { id: 'classic', title: 'Классика', bg: menuclassicbg, cols: 4 },
    { id: 'ice', title: 'Айс кофе', bg: menuicebg },
    { id: 'matcha', title: 'Матча Напитки', bg: menumatchabg },
    { id: 'author', title: 'Авторские', bg: menuauthorbg },
    { id: 'food', title: 'Основное меню', bg: menufoodbg },
    { id: 'dessert', title: 'Десерты', bg: menudessertbg },
]

const Menu = () => {
    const [activeTab, setActiveTab] = useState('classic')

    return (
        <div>
            <Header />
            
            {/* Кнопки категорий */}
            <div className="bg-[#735751] pt-24 pb-4 px-4 sticky top-0 z-40 ">
                <div className="flex flex-wrap justify-center gap-3 max-w-6xl mx-auto">
                    {categories.map(cat => (
                        <button
                            key={cat.id}
                            onClick={() => {
                                setActiveTab(cat.id)
                                document.getElementById(cat.id)?.scrollIntoView({ behavior: 'smooth' })
                            }}
                            className={`px-6 py-2 rounded-full text-lg font-KyivSans transition ${
                                activeTab === cat.id
                                    ? 'bg-white text-[#735751]'
                                    : 'bg-[#8B6B61] text-white hover:bg-[#A78A7F]'
                            }`}
                        >
                            {cat.title}
                        </button>
                    ))}
                </div>
            </div>

            {/* Секции */}
            {categories.map(cat => (
                <div key={cat.id} id={cat.id}>
                    <MenuSection 
                        category={cat.id} 
                        title={cat.title} 
                        bgImage={cat.bg} 
                        cols={cat.cols || 3} 
                    />
                </div>
            ))}

            <Footer />
        </div>
    )
}

export default Menu