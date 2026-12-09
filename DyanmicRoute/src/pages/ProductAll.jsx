
import ProductCard from '../components/ProductCrad'
import { useContext, useEffect } from 'react'
import { ProductContext } from '../context/Products'
import axiosInstance from '../config/axiosInstance'



const ProductAll = () => {
  const { products, setProducts, loading, setLoading } = useContext(ProductContext)
  useEffect(() => {
    const getProducts = async () => {
      try {
        setLoading(true)
        const response = await axiosInstance.get('products')
        console.log(response.data)
        setProducts(response.data)
      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false)
      }
    }
    getProducts()
  }, [])
  return (<>
    <div>ProductAll</div>
    {
      loading ? <div className="min-h-[70vh] flex flex-col items-center justify-center">

        {/* Spinner */}
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 rounded-full border-4 border-gray-200"></div>

          <div className="absolute inset-0 rounded-full border-4 border-indigo-600 border-t-transparent animate-spin"></div>
        </div>

        <h2 className="text-xl font-semibold text-gray-800 mt-6">
          Loading Products
        </h2>

        <p className="text-gray-400 text-sm mt-2">
          Please wait while we fetch your products...
        </p>

      </div> : products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))
    }
  </>
  )
}

export default ProductAll