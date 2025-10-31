import React from 'react'
import { FaHeart, FaPlus } from "react-icons/fa";
import Button from './Button';

const Cards = ({image,name,price}) => {
  return (
    <div className='bg-zinc-200 p-5 rounded-xl'>

        {/* icon section */}
        
        <div className='flex justify-between'>
            <span className='text-3xl text-zink-300 '>
                <FaHeart />
            </span>
            <button className='text-xl bg-gradient-to-b from-orange-400 to-orange-500 text-white px-4 py-3 rounded-lg'>
                <FaPlus />
            </button>
        </div>

         {/* image section */}

        <div className='w-full md:h-50 h-60 '>
            <img src={image} className='w-full h-full object-contain' />
        </div>

        {/* content part */}

        <div className='text-center'>
            <h3 className='text.2xl font-bold'>{name}</h3>
            <p className='text-2xl font-bold mt-4 mb-3'>${price.toFixed(2)}</p>
            <Button content="Shop Now"/>
        </div>
    </div>
  )
}

export default Cards