import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
      <nav className='navbar md:px-10 px-4 py-5 gap-5 flex md:justify-between item-center '>
        <a href="/" className="MagicBolt md:text-5xl text-4xl font-bold text-[#3b3663] hover:text-[#ED693C] transition-colors duration-200">MagicBolt</a>
        <div className='navigations'>
            <ul className='flex justify-between md:gap-10 gap-3 md:p-5 mt-4 font-bold text-[#3b3663]'>
                <a className='hover:text-[#ED693C]  transition-colors duration-200' href="/">Home</a>
                <a className='hover:text-[#ED693C]  transition-colors duration-200' href="/">Pricing</a>
                <a className='hover:text-[#ED693C]  transition-colors duration-200' href="/">Contact</a>
            </ul>
        </div>
      </nav>
    </div>
  )
}

export default Navbar
