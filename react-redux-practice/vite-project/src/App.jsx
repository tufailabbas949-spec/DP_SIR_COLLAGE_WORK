import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useSelector } from 'react-redux'
import { useDispatch } from 'react-redux'
import { increase, decrease } from './features/counterSlice'

function App() {
const {count} =  useSelector((state) => state.counter)
// useDispatch() is a hook provided by the react-redux library that allows you to dispatch actions to the Redux store. It returns a reference to the dispatch function from the Redux store, which you can use to send actions that will trigger state changes in your application.
const dispatch = useDispatch()
  return (
    <div>
      <h1>count is {count}</h1>
     < button onClick={()=>dispatch(increase(`increace, ${count}`))}>Increase</button>
      <button onClick={()=>dispatch(decrease(`decreace, ${count}`))}>Decrease</button>
    </div>
  )
}

export default App
