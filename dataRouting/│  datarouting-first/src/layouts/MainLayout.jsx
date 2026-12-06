import React from 'react'
import { NavLink, Outlet } from 'react-router'

const MainLayout = () => {
  return (
    <div>
        <nav className='bg-gray-800 p-4 text-white'>
          <NavLink to='/' className='mr-4'>Home</NavLink>
         <NavLink to='/contact' className='mr-4'>Contact</NavLink>
         <NavLink to='/about' className='mr-4'>About</NavLink>
         <NavLink to='/product' className='mr-4'>Product</NavLink>
        </nav>
       
        <Outlet />
    </div>
  )
}

export default MainLayout