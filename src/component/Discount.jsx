import React from 'react'
import Button from './Button';

const Discount = () => {
  return (
    <section className='bg-zinc-200 bg-contain bg-no-repeat bg-right'style={{backgroundImage:`url(${'fresh-fruits.png'})`}}>
    
        <div className='md:bg-transparent bg-zinc-200 py-10 flex md:flex-row flex-col md:max-w-[1400px] mx-auto px-10'>
            <span className='md:text-9xl text-6xl text-orange-500 font-bold transform md:-rotate-90 h-fit md:self-center'>20%</span>
            <div className='max-w-[700px]'>
                <h3 className='text-7xl text-zinc-800 font-bold mt-3'>First Order Discount!</h3>
                <p className='text-zinc-600 my-6'>Enjoy an exclusive first order discount on our grocery website shop fresh essentials and save first purchase. fast delivery and quality guaranteed.</p>

                <Button content="Get a Discount"/>
            </div>
        </div>
    </section>
  )
}

export default Discount