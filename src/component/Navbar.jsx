import React, { useEffect, useState } from 'react'
import { IoIosHeart } from "react-icons/io";
import { FaCartShopping } from "react-icons/fa6";
import { IoSearch } from "react-icons/io5";
import { GiHamburgerMenu } from "react-icons/gi";
import { TbMenu3 } from "react-icons/tb";

const Navbar = () => {
    const [isScrolled,setIsScrolled] = useState(false)
    const[showMenu,setShowMenu]=useState(false);

    const toggleMenu =()=>{
        setShowMenu(!showMenu)
    }

    useEffect(()=>{
        const handleScroll =()=>{
            setIsScrolled(window.scrollY > 10)
        }
        window.addEventListener('scroll',handleScroll)
    },[])
  return (
    <header className={`bg-white fixed top-0 left-0 right-0 z-10 ${isScrolled ? 'drop-shadow-md' : ""}`}>
        <nav className='flex justify-between max-w-[1400px] mx-auto md:h-[14vh] h-[12vh] items-center px-10'>
            <a href="#" className='text-3xl font-bold'>
                Gr<span className='text-orange-500'>o</span>cify
            </a>
                {/* Desktop menu */}
            <ul className='md:flex items-center gap-x-15 hidden'>
                <li>
                    <a href="#" className='font-semibold tracking-wider text-orange-500'>Home</a>
                </li>
                <li>
                    <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>About us</a>
                </li>
                <li>
                    <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Process</a>
                </li>
                <li>
                    <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Contact us</a>
                </li>
            </ul>

            {/* Nav actions */}

            <div className='flex items-center gap-x-5'>
                {/* input field */}
                <div className='md:flex p-1 border-2 border-orange-500 rounded-full hidden'>
                    <input type="text" name="text" id="text" placeholder="Search..." className='flex-1 h-[5vh] p-x-3 focus:outline-none w-50' />
                    <button className='bg-gradient-to-b from-orange-400 to-orange-500 text-white w-10 h-10 flex justify-center items-center rounded-full text-xl'>
                        <IoSearch />
                    </button>
                </div>

                <a href="#" className='text-zinc-800 text-2xl'>
                    <IoIosHeart />
                </a>

                <a href="#" className='text-zinc-800 text-2xl'>
                    <FaCartShopping />
                </a>
                {/* Hamburger */}
                <a href="#"  className='text-zinc-800 text-2xl md:hidden' onClick={toggleMenu}>
                    {showMenu ? <TbMenu3 />  : <GiHamburgerMenu />}
                </a>
            </div>

            {/* Mobile Menu*/}

            <ul className={`flex flex-col gap-y-12 bg-orange-500/15 backdrop-blur-xl rounded-xl p-10 items-center gap-x-15 md:hidden shadow-xl absolute top-30 -left-full transform -translate-x-1/2 transition-all duration-500 ${showMenu ? 'left-1/2' :""}`}>
                <li>
                    <a href="#" className='font-semibold tracking-wider text-orange-500'>Home</a>
                </li>
                <li>
                    <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>About us</a>
                </li>
                <li>
                    <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Process</a>
                </li>
                <li>
                    <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Contact us</a>
                </li>

                <li className='flex p-1 border-2 border-orange-500 rounded-full md:hidden'>
                    <input type="text" name="text" id="text" placeholder="Search..." className='flex-1 h-[5vh] p-x-3 focus:outline-none w-50' />
                    <button className='bg-gradient-to-b from-orange-400 to-orange-500 text-white w-10 h-10 flex justify-center items-center rounded-full text-xl'>
                        <IoSearch />
                    </button>
                </li>
            </ul>

            
        </nav>
    </header>
  )
}

export default Navbar