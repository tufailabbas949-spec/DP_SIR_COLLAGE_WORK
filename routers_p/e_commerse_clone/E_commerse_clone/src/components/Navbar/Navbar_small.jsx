import React from 'react'
import { ShoppingCart, Bell } from 'lucide-react'
export const Navbar_small = () => {
  return (
    <>
    <div className=' items-center flex justify-end pr-5 py-1 gap-2'>
            <ShoppingCart />
        <Bell/>
    </div>
  
    </>
  )
}
export default Navbar_small
