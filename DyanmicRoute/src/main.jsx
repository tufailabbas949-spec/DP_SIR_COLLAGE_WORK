import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AppRoutes from './routes/AppRoutes'
import { ProductProvider } from './context/Products'

createRoot(document.getElementById('root')).render(
<ProductProvider >
<AppRoutes/>
</ProductProvider>

 
)
