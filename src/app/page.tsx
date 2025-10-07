import React from 'react'
import Navbar from './components/navbar'
import Slider from './components/slider'
import Special from './components/special1'
import Report from './components/report'
import Collaboration from './components/collaboration'
import Expertise from './components/experties'
import Research from './components/research'
import Future from './components/future'
import Footer from './components/footer'

const Home = () => {
  return (
    <div>
      <Navbar />
      <Slider />
      <Special />
      <Report />
      <Collaboration />
      <Expertise />
      <Research />
      <Future />
      <Footer />
    </div>
  )
}

export default Home
