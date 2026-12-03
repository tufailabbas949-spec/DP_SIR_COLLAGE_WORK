import React from 'react'

export const Card = () => {
  return (
    <div>
        <h1 className='text-center bg-red-500 font-bold'>form enter your details</h1>
        <p>name : {user.name}</p>
        <p>email : {user.email}</p>
        <p>password : {user.password}</p>
    </div>
  )
}
