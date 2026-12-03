import React, { useContext } from 'react'
import { MyStore } from '../context/MyStrore'

const Temp = () => {
 const data =useContext(MyStore)
  return (
    <div>
        <h2> components data's : {data}</h2>
    </div>

  )
}

export default Temp