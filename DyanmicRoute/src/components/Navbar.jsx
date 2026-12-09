
import React from 'react'
import { Link, NavLink } from 'react-router'

const Navbar = () => {
  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <Link to="/" className="text-2xl font-bold text-gray-900">
          SHOP<span className="text-indigo-600">X.</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 font-medium text-gray-600">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/products">Products</NavLink>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="flex items-center gap-4">
          <button className="text-xl">♡</button>
          <button className="bg-gray-900 text-white px-5 py-2 rounded-full hover:bg-indigo-600 transition">
            Cart (0)
          </button>
        </div>

      </div>
    </nav>
  )
}

export default Navbar
