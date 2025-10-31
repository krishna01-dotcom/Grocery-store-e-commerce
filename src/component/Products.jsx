import React, { useState } from 'react'
import PrebuildHeading from './PrebuildHeading'
import Cards from './Cards';
import Button from './Button';


const Products = () => {

    const categories = ['All','Fruits','Vegetables','Dairy','SeaFood'];
    const [activeTab,setActiveTab] = useState('All');

    let filteredItems = activeTab === 'All' ? items : items.filter(item => item.category === activeTab);

    const rendercards = filteredItems.slice(0,8).map(product =>{
        return(
            <Cards image={product.image} name={product.name} price={product.price}/>
        )
    })

  return (
    <section>
        <div className='max-w-[1400px] mx-auto px-10 py-20'>
            <PrebuildHeading highlight="Our" heading="Products"/>

            {/* Tabs */}
            <div className='md:flex grid grid-cols-3 gap-3 justify-center mt-10'>
                {categories.map(category=>{
                    return(
                        <button key={category} className={`rounded-lg cursor-pointer px-5 py-2 text-lg ${activeTab === category ? 'bg-gradient-to-b from-orange-400 to-orange-500 text-white'  : 'bg-zinc-200'}`} onClick={()=>setActiveTab(category)}>
                        {category}
                    </button>
                    )
                })}
            </div>

            {/* Product listing */}

            <div className='grid md:grid-cols-4 grid-cols-1 gap-9 mt-20'>
                {rendercards}
            </div>

            <div className='flex justify-center mt-10'>
                   <Button content="View All"/>
            </div>

        </div>
    </section>
  )
}

export default Products


const items= [
    {
        id:1,
        name:'Butter',
        price:3.0,
        category:'Dairy',
        image:'/butter.png'
    },

    {
        id:2,
        name:'Strawberry',
        price:3.0,
        category:'Fruits',
        image:'/strawberry.png'
    },

    {
        id:3,
        name:'Eggs',
        price:3.0,
        category:'Dairy',
        image:'/eggs.png'
    },

    {
        id:4,
        name:'Cabbage',
        price:3.0,
        category:'Vegetables',
        image:'/cabbage.png'
    },

    {
        id:5,
        name:'Eggplant',
        price:3.0,
        category:'Vegetables',
        image:'/eggplant.png'
    },

    {
        id:6,
        name:'Shrimp',
        price:3.0,
        category:'SeaFood',
        image:'/shrimp.png'
    },

    {
        id:7,
        name:'Kiwi',
        price:3.0,
        category:'Fruits',
        image:'/kiwi.png'
    },

    {
        id:8,
        name:'Capsicum',
        price:3.0,
        category:'Vegetables',
        image:'/capsicum.png'
    },

    {
        id:9,
        name:'Broccoli',
        price:3.0,
        category:'Vegetables',
        image:'/broccoli.png'
    },

    {
        id:10,
        name:'Cheese',
        price:3.0,
        category:'Dairy',
        image:'/cheese.png'
    },

    {
        id:11,
        name:'Yogurt',
        price:3.0,
        category:'Dairy',
        image:'/yogurt.png'
    },

    {
        id:12,
        name:'Beef',
        price:3.0,
        category:'SeaFood',
        image:'/beef.png'
    },

    {
        id:13,
        name:'ChickenBreast',
        price:3.0,
        category:'SeaFood',
        image:'/chicken-breast.png'
    },

    {
        id:14,
        name:'Kale',
        price:3.0,
        category:'Vegetables',
        image:'/kale.png'
    },

    {
        id:15,
        name:'CondensedMilk',
        price:3.0,
        category:'Dairy',
        image:'/condensed-milk.png'
    },

    {
        id:16,
        name:'Salmon',
        price:3.0,
        category:'SeaFood',
        image:'/salmon.png'
    },

    {
        id:17,
        name:'Banana',
        price:3.0,
        category:'Fruits',
        image:'/banana.png'
    },

    {
        id:18,
        name:'Milk',
        price:3.0,
        category:'Dairy',
        image:'/milk.png'
    },

    {
        id:19,
        name:'Pineapple',
        price:3.0,
        category:'Fruits',
        image:'/pineapple.png'
    },

    {
        id:20,
        name:'Tofu',
        price:3.0,
        category:'Dairy',
        image:'/tofu.png'
    },

    {
        id:21,
        name:'Tilapia',
        price:3.0,
        category:'SeaFood',
        image:'/tilapia.png'
    },

    {
        id:22,
        name:'SliceCheese',
        price:3.0,
        category:'Dairy',
        image:'/slice-cheese.png'
    },

    {
        id:23,
        name:'RicottaCheese',
        price:3.0,
        category:'Dairy',
        image:'/ricotta-cheese.png'
    },

    {
        id:24,
        name:'Grapes',
        price:3.0,
        category:'Fruits',
        image:'/grapes.png'
    },

    {
        id:25,
        name:'Lettuce',
        price:3.0,
        category:'Vegetables',
        image:'/lettuce.png'
    }
   
]
