import {createContext, useState} from "react";

export const ProductContext = createContext();

export const ProductProvider = ({children}) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [singleProduct, setSingleProduct] = useState(null);
    return(
        <ProductContext.Provider value={{products, setProducts,singleProduct,setSingleProduct, loading, setLoading}}>
            {children}
            </ProductContext.Provider>
    )
}