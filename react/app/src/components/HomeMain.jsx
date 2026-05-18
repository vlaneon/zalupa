import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import HomeBg from '../img/main.png'
import Eracoffeeshop from '../img/eracoffeeshop.png'
import WaveImg from '../img/wavetop.png'

const HomeMain = () => {
    const navigate = useNavigate()
    const [showPromo, setShowPromo] = useState(false)

    return (
        <div className="relative w-full h-screen overflow-visible font-BonaNova">
            <img 
                src={HomeBg} 
                alt="Background" 
                className="absolute inset-0 w-full h-full object-cover sm:blur-[10px] lg:blur-[0px]"
                style={{ objectPosition: '80% 50%' }}
            />

            <div className="absolute inset-0" />
            
            {/* Контент */}
            <div className="relative z-10 flex flex-col items-start justify-start h-full px-[5%] sm:px-[8%] lg:px-[10%] pt-[20%] sm:pt-[60%] lg:pt-[10%]">
                <div className="flex flex-col items-center">
                    <img 
                        src={Eracoffeeshop} 
                        alt="ERA Coffee Shop" 
                        className="h-36 sm:h-full lg:h-56 w-auto sm:w-full lg:w-auto mb-6 sm:mb-6 lg:mb-8 cursor-pointer hover:scale-110 hover:brightness-75 transition-all duration-300"
                        onClick={() => navigate('/menu')}
                    />
                    
                    <button
                        onClick={() => navigate('/history')}
                        className="bg-[#735751]/80 backdrop-blur-sm text-white px-14 sm:px-18 lg:px-24 py-4 sm:py-4 lg:py-4 rounded-[50px] text-xl sm:text-5xl lg:text-3xl font-medium hover:bg-[#674e48] transition duration-300 shadow-lg"
                    >
                        УЗНАТЬ БОЛЬШЕ ОБ ИСТОРИИ КОФЕ
                    </button>
                </div>
            </div>
            
            {/* Волна с акциями внизу */}
            <div className="absolute bottom-0 left-0 right-0 z-10">
                <img 
                    src={WaveImg} 
                    alt="Wave" 
                    className="w-full sm:w-full h-52 sm:h-96 lg:h-auto"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center pt-[12%] sm:pt-[20%] lg:pt-[8%]">
                    <div 
                        className="relative"
                        onMouseEnter={() => setShowPromo(true)}
                        onMouseLeave={() => setShowPromo(false)}
                    >
                        <h2 className="text-4xl sm:text-7xl lg:text-7xl font-bold text-white cursor-pointer hover:text-[#E7D7C1] transition duration-300">
                            НАШИ АКЦИИ
                        </h2>
                        
                        {showPromo && (
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 w-[95vw] sm:w-[85vw] lg:w-[90vw] lg:max-w-3xl bg-white rounded-[20px] shadow-2xl p-5 sm:p-6 lg:p-6 z-50">
                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                                    <div className="bg-[#f5f0ee] rounded-[15px] p-4 text-center">
                                        <p className="text-[#735751] font-bold text-6xl sm:text-6xl lg:text-2xl mb-2">4тый напиток бесплатно</p>
                                        <p className="text-[#735751] text-3xl sm:text-3xl lg:text-xl">при заказе от 3х напитков</p>
                                    </div>
                                    <div className="bg-[#f5f0ee] rounded-[15px] p-4 text-center">
                                        <p className="text-[#735751] font-bold text-6xl sm:text-6xl lg:text-2xl mb-2">Скидка 30%</p>
                                        <p className="text-[#735751] text-3xl sm:text-3xl lg:text-xl">на каждую 10ую покупку</p>
                                    </div>
                                    <div className="bg-[#f5f0ee] rounded-[15px] p-4 text-center">
                                        <p className="text-[#735751] font-bold text-6xl sm:text-6xl lg:text-2xl mb-2">Круассан бесплатно</p>
                                        <p className="text-[#735751] text-3xl sm:text-3xl lg:text-xl">при заказе от 3х блюд</p>
                                    </div>
                                </div>
                                <div className="absolute bottom-[-8px] left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45"></div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HomeMain