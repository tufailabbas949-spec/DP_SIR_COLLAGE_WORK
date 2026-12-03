import React from 'react'
import NoteCard from './components/NoteCard'
import Form from './components/Form'

const App = () => {
  return (
    <div className='h-screen w-screen flex gap-5 p-10'>
      <Form />
    <NoteCard />
    </div>
  )
}

export default App