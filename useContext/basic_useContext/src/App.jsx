import { useContext, useState } from 'react'
import { MyStore } from './context/MyStrore'
import Temp from './components/temp'


function App() {
  const [count, setCount] = useState(0)
 const cd =  useContext(MyStore)
 console.log(cd)

  return (
    <>
    <h1>{cd}</h1>
    <Temp />
    </>
  )
}

export default App
