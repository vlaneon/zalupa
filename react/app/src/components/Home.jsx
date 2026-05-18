import React from 'react'
import Header from './Header'
import Footer from './Footer'
import HomeMain from './HomeMain'
import HomeSlider from './HomeSlider'
import HomeSection1 from './HomeSection1'
import HomeFacts from './HomeFacts'
import overlay from '../img/overlay.svg'

const Home = () => {
  return (
    <div>
      <Header />
      <div id="main"><HomeMain /></div>
      <div id="slider"><HomeSlider /></div>
      <div id="section1"><HomeSection1 /></div>
      {/* Общая обертка для HomeFacts + Footer */}
      <div className="relative bg-[#735751]">
        <HomeFacts />
        <Footer />
        <img 
          src={overlay} 
          alt="" 
          className="absolute top-0 left-0 w-full h-full object-cover z-10 pointer-events-none opacity-20"
        />
      </div>
    </div>
  )
}

export default Home