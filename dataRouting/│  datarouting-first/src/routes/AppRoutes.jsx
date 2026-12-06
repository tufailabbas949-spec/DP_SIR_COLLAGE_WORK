import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import MainLayout from '../layouts/MainLayout.jsx'

const AppRoutes = () => {
    const routes = createBrowserRouter([
        {path: '/',
         element: <MainLayout/>,
         children: [
            {path: '',element: <div>home</div>},
             {path: 'contact',element: <div>contact</div>},
              {path: 'about',element: <div>About</div>},
               {path: 'product',element: <div>product</div>},
            
         ]
        },
        {
            path: '/contact',
            element: <div>Contact</div>
        }
    ])
  return (
    <RouterProvider router={routes}/>
  )
}

export default AppRoutes