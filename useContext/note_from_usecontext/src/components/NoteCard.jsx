import React, { useContext } from 'react'
import { FormaDataContext } from '../context/FormData'
const NoteCard = () => {
  const {setFormData,formData} = useContext(FormaDataContext)
  console.log(formData)
  return (
      <div  className='bg-red-500 w-[50%] h-full p-5 flex gap-5 flex-col sm:flex-row'>
       {
        formData.map(({title,dicreption})=>{
            return(
                <div className='w-full bg-gray-500 rounded-2xl px-2 py-5  '>
            <h2>title : {title}</h2>
            <h4> dicreption :{dicreption}</h4>
        </div>
            )
        })
       }
      </div>
  )
}

export default NoteCard