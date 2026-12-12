
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increaseByValue, increment, resetCount } from './state/counterSlice'
import { useState } from 'react'

function App() {
  const [increamentByValue, setIncreamentByValue] = useState(0)
  const { count } = useSelector((store) => store.counter)

  const dispatch = useDispatch()

  console.log(count)
  console.log(dispatch)

  return (
    <div className="min-h-screen bg-[#09090b] text-white flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-md">

        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm text-gray-400 mb-5">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            Redux Toolkit
          </div>

          <h1 className="text-4xl font-bold tracking-tight">
            Counter <span className="text-indigo-500">App</span>
          </h1>

          <p className="text-gray-500 mt-3 text-sm">
            Manage your counter with Redux
          </p>
        </div>

        {/* Counter Card */}
        <div className="bg-[#18181b] border border-white/10 rounded-3xl p-8 shadow-2xl">

          <div className="text-center mb-8">
            <p className="text-gray-400 text-sm font-medium mb-4">
              CURRENT COUNT
            </p>

            <div className="text-7xl font-bold tracking-tighter text-white py-5">
              {count}
            </div>

            <div className="inline-flex px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs">
              Live Counter
            </div>
          </div>

          {/* Increment / Decrement */}
          <div className="grid grid-cols-2 gap-4 mb-4">

            <button
              onClick={() => dispatch(increment())}
              className="bg-indigo-600 hover:bg-indigo-500 active:scale-95 transition-all rounded-xl py-4 font-semibold flex items-center justify-center gap-2"
            >
              <span className="text-xl">+</span>
              Increment
            </button>

            <button
              onClick={() => dispatch(decrement())}
              className="bg-white/5 hover:bg-white/10 border border-white/10 active:scale-95 transition-all rounded-xl py-4 font-semibold flex items-center justify-center gap-2"
            >
              <span className="text-xl">−</span>
              Decrement
            </button>

          </div>

          {/* Reset */}
          <button
            onClick={() => dispatch(resetCount())}
            className="w-full bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 rounded-xl py-3.5 font-semibold transition-all mb-7"
          >
            Reset Counter
          </button>

          {/* Custom Increment */}
          <div className="border-t border-white/10 pt-6">

            <label className="block text-sm text-gray-300 font-medium mb-3">
              Increase by custom value
            </label>

            <input
              type="number"
              placeholder="Enter a number..."
              onChange={(e) => setIncreamentByValue(e.target.value)}
              className="w-full bg-[#09090b] border border-white/10 focus:border-indigo-500 outline-none rounded-xl px-4 py-3.5 text-white placeholder:text-gray-600 transition-all mb-4"
            />

            <button
              onClick={() => dispatch(increaseByValue(increamentByValue))}
              className="w-full bg-white text-black hover:bg-gray-200 active:scale-95 transition-all rounded-xl py-3.5 font-bold"
            >
              Increase by Value
            </button>

          </div>

        </div>

        {/* Footer */}
        <p className="text-center text-gray-600 text-xs mt-7">
          Built with React + Redux Toolkit
        </p>

      </div>
    </div>
  )
}

export default App
