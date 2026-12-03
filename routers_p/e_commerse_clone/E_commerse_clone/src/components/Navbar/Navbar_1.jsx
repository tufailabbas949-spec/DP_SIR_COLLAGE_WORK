import React from 'react'
import { useEffect,useState ,useRef} from 'react'
import {useNavigate} from 'react-router-dom'
import {Search} from "lucide-react"
export const Navbar_1 = () => {
  const [item, setItem] = React.useState('');
  const inputRef = useRef(null);
  const handleFocus = () => {
    inputRef.current.focus();
  }
  const navigate = useNavigate();
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Enter') {
        navigate(`/search?q=${item}`);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, navigate]);
  return (
    <>
    <div className="w-full h-16 bg-gray-800 text-white flex items-center justify-between gap-6 sm:gap-0 sm:justify-around  px-4">
      <div className="flex items-center ">
        <p className="text-4xl font-bold text-red-600">z</p>
        <p  className="text-4xl font-bold text-blue-300">d</p>
        <p  className="text-4xl font-bold text-yellow-300">a</p>
        <p  className="text-4xl font-bold text-green-300">y</p>
      </div>
      <select className="text-white-500 bg-gray-600 hidden sm:block text-center capitalize sm:p-0.5 sm:w-30">
        <option value="phone">phone</option>
        <option value="option2">Option 2</option>
        <option value="option3">Option 3</option>
        <option value="option4">Option 4</option>
        <option value="option5">Option 5</option>
      </select>
      <div className='relative left-20 text-black xl:block hidden'><Search/></div>
      <div className="flex items-center gap-1 sm:gap-x-4">
        <input ref={inputRef} onChange={(e)=>{setItem(e.target.value)}} value={item}
         type="text" placeholder={ `Search...`} className="px-2  pl-10 py-1 rounded bg-white text-black w-full md:w-100 sm:w-50 lg:w-150 xl:w-200" />
        <button onClick={()=>{
          inputRef.current.focus();
        }} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded">
          Search
        </button>
      </div>
      {/* <button className='hidden md:block uppercase'>advanced</button> */}
      <button  onClick={() => navigate('/login')} className='hidden lg:block hover:text-blue-500'>login</button>
      <button onClick={() => navigate('/signup')} className='hidden lg:block hover:text-blue-500'>sign up</button>
    </div>
  
    <div className="w-full h-full bg-gray-200 text-black p-2 sm:text-2xl ">
      <p>Search results for: {item}</p>
    </div>
    </>
  )
}
export default Navbar_1
