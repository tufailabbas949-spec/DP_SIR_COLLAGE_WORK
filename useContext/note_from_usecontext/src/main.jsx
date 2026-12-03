import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {FormaDataContextProvider} from "../src/context/FormData.jsx"

createRoot(document.getElementById('root')).render(
   <FormaDataContextProvider>
    <App />
   </FormaDataContextProvider>

)
