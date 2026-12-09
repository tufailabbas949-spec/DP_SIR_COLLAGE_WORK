
import React from 'react'
import { Link } from 'react-router'
import { useContext } from 'react'
import { ProductContext } from '../context/Products'

const SingleProduct = () => {
   const {singleProduct} = useContext(ProductContext)
  return (
    <section className="max-w-7xl mx-auto px-6 py-12">

      <Link
        to="/products"
        className="text-gray-500 hover:text-indigo-600 transition"
      >
        ← Back to Products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-14 mt-10">

        {/* Product Image */}
        <div className="bg-white border border-gray-100 rounded-3xl p-10 flex items-center justify-center">
            <img src={singleProduct?.image} alt={singleProduct?.title} className="h-full" />
          <div className="w-full h-[450px] bg-gray-50 rounded-2xl flex items-center justify-center">
            <span className="text-gray-400">Product Image</span>
          </div>

        </div>

        {/* Product Information */}
        <div className="flex flex-col justify-center">

          <span className="text-indigo-600 font-semibold uppercase tracking-wider">
            {singleProduct?.category}
          </span>

          <h1 className="text-4xl font-bold text-gray-900 mt-4">
            {singleProduct?.title}
          </h1>

          <div className="flex items-center gap-3 mt-5">
            <span className="text-yellow-500 text-xl">★★★★★</span>
            <span className="text-gray-400 text-sm">
              (Customer Reviews)
            </span>
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mt-7">
           {singleProduct?.price}
          </h2>

          <p className="text-gray-500 leading-7 mt-6">
            Product description will appear here. Explore premium quality
            products designed to provide the best shopping experience.
          </p>

          {/* Quantity */}
          <div className="mt-8">
            <h3 className="font-semibold mb-3">Quantity</h3>

            <div className="flex items-center border border-gray-200 rounded-xl w-fit">
              <button className="px-5 py-3 hover:bg-gray-100">-</button>
              <span className="px-5 py-3 border-x">1</span>
              <button className="px-5 py-3 hover:bg-gray-100">+</button>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 mt-8">

            <button className="flex-1 bg-indigo-600 text-white py-4 rounded-xl font-semibold hover:bg-indigo-700 transition">
              Add to Cart
            </button>

            <button className="border border-gray-300 px-6 rounded-xl text-2xl hover:bg-gray-100 transition">
              ♡
            </button>

          </div>

          {/* Additional Information */}
          <div className="border-t border-gray-200 mt-10 pt-6 space-y-4 text-gray-500">
            <p>✓ Premium Quality</p>
            <p>✓ Secure Shopping</p>
            <p>✓ Customer Support</p>
          </div>

        </div>

      </div>
    </section>
  )
}

export default SingleProduct;
