import React, {useContext} from 'react'
import { useForm } from 'react-hook-form';
import {FormaDataContext} from "../context/FormData.jsx"

const Form = () => {
      const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
const {setFormData,formData} = useContext(FormaDataContext)
// console.log("context data",cd)
  const handleForm = async (data)=>{
   
    await setFormData([...formData,data])
     console.log(data)
   

  }
  return (
    <div className='bg-red-500 w-[50%] h-full'>
        <form onSubmit={handleSubmit(handleForm)}>
        <input {...register('title')} type='text' placeholder='enter title' />
        <input  {...register('dicreption')} type='text' placeholder='enter dicreption' />
        <button >submit</button>
        </form>
      </div>
  )
}

export default Form