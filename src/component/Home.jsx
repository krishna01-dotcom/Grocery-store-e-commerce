import React from 'react'
import Navbar from './Navbar'
import Hero from '../Hero'
import Category from './Category'
import Values from './Values'
import Products from './Products'
import Discount from './Discount'
import Process from './Process'
import Testimonial from './Testimonial'
import Footer from './Footer'



const Home = () => {
  return (
    <div>
        <Hero />
        <Navbar />
        <Category />
        <Values />
        <Products />
        <Discount />
        <Process />
        <Testimonial />
        <Footer />
    </div>
  )
}

export default Home