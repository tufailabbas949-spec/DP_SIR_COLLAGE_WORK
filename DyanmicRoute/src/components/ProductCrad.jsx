import React from 'react'
import { Link,NavLink } from 'react-router'

const ProductCard = ({product}) => {
    console.log(product)
  return (
    <div className="bg-white rounded-2xl border overflow-hidden hover:shadow-xl transition">

      <div className="h-64 bg-gray-100 flex items-center justify-center">
       <img src={product?.image} alt={product?.title} className="h-full" />
      </div>

      <div className="p-5">
        <p className="text-sm text-gray-400">{product?.category}</p>

        <h2 className="text-xl font-semibold mt-2">
          {product?.title}
        </h2>

        <div className="flex justify-between mt-4">
          <h3 className="text-xl font-bold">₹ {product?.price}</h3>
          <span className="text-yellow-500">★★★★★</span>
        </div>

        <NavLink
          to={`/products/${product?.id}`}
          className="block text-center mt-5 bg-black text-white py-3 rounded-xl hover:bg-indigo-600 transition"
        >
          View Details
        </NavLink>
        
      </div>

    </div>
  )
}

export default ProductCard