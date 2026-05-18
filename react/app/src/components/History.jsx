import React from 'react'
import { useEffect } from 'react'
import Header from './Header'
import Footer from './Footer'
import HistorySection1 from './HistorySection1'
import HistorySection2 from './HistorySection2'
import waveImg from '../img/waveshistory.svg'

const History = () => {

    useEffect(() => {
    window.scrollTo(0, 0)
    }, [])

  return (
    <div>
        <Header />
        <HistorySection1 />

        {/* <div className="relative">
            <img src={waveImg} alt="" className="absolute w-full h-auto" />
        </div> */}

        <HistorySection2 />
        <Footer />
    </div>
  )
}

export default History