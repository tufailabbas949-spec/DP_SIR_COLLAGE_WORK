import React from 'react'
import { Link ,NavLink} from 'react-router-dom'

export const Navigate = () => {
  return (
    <div className=" h-full capitalize text-sm/2  text-black flex flex-col sm:flex-row py-3
     items-center sm:text-xl bg-white justify-center sm:gap-10  gap-4 px-4">
      <NavLink to="/"  className={({isActive}) => isActive ? 'text-blue-500': ''}>
        Home
      </NavLink>
      <NavLink to="/about" className={({ isActive }) => isActive ? 'text-blue-500' : ''}>
        About
      </NavLink>
      <NavLink to="/product" className={({ isActive }) => isActive ? 'text-blue-500' : ''}>
        Product
      </NavLink>
      <NavLink to="/context" className={({ isActive }) => isActive ? 'text-blue-500' : ''}>
        Context
      </NavLink>
      <NavLink to="/login" className={({isActive}) => isActive ? 'text-blue-500': ''} className='lg:hidden'>
        Login
      </NavLink>
      <NavLink to="/signup" className={({isActive}) => isActive ? 'text-blue-500': ''} className='lg:hidden'>
        Signup
      </NavLink>
    </div>
  )
}
export default Navigate
