import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
      <nav className='navbar px-48 py-5 flex justify-between item-center'>
        <a href="/" className="MagicBolt text-5xl font-bold text-[#3b3663] hover:text-[#ED693C] transition-colors duration-200">MagicBolt</a>
        <div className='navigations'>
            <ul className='flex justify-between gap-10 p-5 font-bold text-[#3b3663]'>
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
