import React from 'react'
import { useState} from 'react'
 export const Singup = () => {
//   const [signupData, setSignupData] = useState(()=>{
//     return JSON.parse(localStorage.getItem(signupData)) || ""
//   });

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setSignupData(prevData => ({
//       ...prevData,
//       [name]: value
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // Handle form submission logic here
//   };
// useEffect(()=>{
//   localStorage.setItem("userdata",JSON.stringify(signupData))
// },[signupData])
  return (
    <div className='w-full h-150 bg-gray-100 text-black p-4'>
        <div >
        <form className='flex flex-col gap-2 w-full sm:w-1/2 md:w-1/3 lg:w-1/4 mx-auto mt-10 p-4 border rounded'>
            <h2 className='text-2xl font-bold mb-4 text-center'>Sign Up</h2>
            <input type="text" placeholder='Enter your name' className='p-2 border rounded' />
            <input type="date" placeholder='Enter your date of birth' className='p-2 border rounded' />
            <input type="email" placeholder='Enter your email' className='p-2 border rounded' />
            <input type="number" placeholder='Enter your phone number' className='p-2 border rounded' />
            <input type="password" placeholder='Enter your password' className='p-2 border rounded' />
            <button type="submit" className='bg-blue-500 text-white p-2 rounded hover:bg-blue-600'>Sign Up</button>
        </form>
        </div>
    </div>
  )
}
 export default Singup
