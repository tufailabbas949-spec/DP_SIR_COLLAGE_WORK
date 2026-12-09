import React, { useEffect } from 'react'
import { useParams } from 'react-router'
import SingleProduct from '../components/SingleProduct'
import { useContext } from 'react'
import { ProductContext } from '../context/Products'
import axiosInstance from '../config/axiosInstance'

const ProductDetails = () => {
    const {singleProduct, setSingleProduct} = useContext(ProductContext)
    const {id} = useParams()
    useEffect(() => {
        const getSingleProduct = async () => {
            try {
                const response = await axiosInstance.get(`products/${id}`)
                console.log(response.data)
                setSingleProduct(response.data)
            } catch (error) {
                console.log(error)
            }         
    }
    getSingleProduct()
}, [id])
    
  return (<>
    <div>ProductDetails</div>
    <h1>{id}</h1>
    <SingleProduct id={id} />
    </>
  )
}

export default ProductDetails