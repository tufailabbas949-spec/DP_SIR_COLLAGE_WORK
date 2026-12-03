import React from 'react'
import { useForm } from 'react-hook-form';

const Form = () => {
 const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode:"onChange",
  });
  console.log(errors)
  //   const formHandSubmit = (data)=>{
//     console.log(data)
//   }
  return (
    <div className='h-screen w-screen flex items-center justify-center'>
        <form className='h-100 rounded-lg w-100 bg-gray-500 p-10 flex gap-3 flex-col items-center justify-center'
         onSubmit={handleSubmit((data)=> console.log(data))}>
            <input className='w-full  border-2 bg-white rounded-[10px]' type='text' placeholder='enter your first name ' {...register('firstName',{
                required:" first name is required h"
            })} />
              {errors.firstName && <p className='text-xs'>{errors.firstName.message}</p>}
            <input className='w-full  border-2 bg-white rounded-[10px]' type='text' placeholder='enter your last  name ' {...register('lastName',{
                required:" last name is required h"
            })} />
              {errors.lastName && <p className='text-xs'>{errors.lastName.message}</p>}
            <input  className='w-full border-2 bg-white rounded-[10px]' type='password' placeholder='enter your password' {...register('password',{
                required:" password is required h",
                minLength:{
                    value:10,
                    message:"minimum lenght 10"
                },
                maxLength:{
                    value:10,
                    message:"maximum length 10"
                }
            })} />
        {errors.password && <p className='text-xs'>{errors.password.message}</p>}
        <button>submit</button>
        </form>
    
    </div>
  )
}

export default Form