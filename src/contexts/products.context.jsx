import {useState,createContext} from 'react';
import SHOP_DATA from '../shop-data.json';

export const ProductsContext = createContext({
    products:[],
});


 export const ProductsProvider = ({children})=>{
    const [Products,setProducts] = useState(SHOP_DATA);
    const value = {Products,setProducts};

    return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>

}