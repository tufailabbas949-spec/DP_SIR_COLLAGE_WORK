import React from 'react'
import { createBrowserRouter, RouterProvider } from "react-router"
import MainLayout from '../layout/MainLayout'
import ProductAll from '../pages/ProductAll'
import ProductDetail from '../pages/ProductDetails'
const AppRoutes = () => {
    const router = createBrowserRouter([
        { path: '/', 
        element: <MainLayout />,
        children: [
            {path: '', element: <div>Home</div>},
            {path: 'products/:id', element: <ProductDetail/>},
            {path: 'products', element: <ProductAll/>},

            {path: '*' , element: <div className='text-center text-6xl text-red-500'>404 Not Found</div>},
        ]
        },

    ])
    return (
        <RouterProvider router={router} />
    )
}

export default AppRoutes