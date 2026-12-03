import React from 'react'
import { Link, NavLink } from 'react-router-dom'
export const Catagory_com = (props) => {
    console.log(props.title)
  return (
    <>
        <div className='flex flex-col gap-2'>
         <div >
             <img className='rounded-full object-fit h-26 w-26 border-gray-500 border-2' src={props.img} alt={props.title} />
         </div>
         <NavLink  to="" className= {(isActive)=> isActive ?  'text-black' :''}onClick={(e)=>{ e.preventDefault()}}>{
            props.title}</NavLink>
          
        </div>

    </>
  )
}
