import { useContext} from "react";
import {ProductsContext} from '../../contexts/products.context'
import ProductCard from '../../components/product-card/product-card'
import './shop.scss';
const  Shop = ()=>{

    const {Products} = useContext(ProductsContext);
    return (
        <div className="products-container">
           {Products.map((product)=>(
              <ProductCard key={product.id} product={product}></ProductCard>
           ))}
        </div>
    )
}

export default Shop;