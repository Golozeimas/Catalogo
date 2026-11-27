import { useEffect, useState } from "react"
import axios from "axios"
import type { Product } from "../types/Product"
import Spinner from "./Spinner"
import "./ProductCard.css"

function ProductCard(){
    
    const[products, setProducts] = useState<Product[]>([])
    const[loading, setLoading] = useState(true)
    useEffect(()=>{
        async function getAllProducts(){
            try{
                const response = await axios.get("https://dummyjson.com/products?limit=0")
                
                if(response.status !== 200){
                    throw new Error("Erro na API" + response.status + response.statusText)
                }
                setProducts(response.data.products)
            }catch(err){
                throw new Error("Erro: " + err)
            }finally{
                setLoading(false)
            }
        
        }

        getAllProducts()
    }, [])

    if(loading){
        return <Spinner />
    }
    
    return(
        <div className="product-grid">
            {products.map((item)=>{
                return (
                    <div className="product-card" key={item.id}>
                        <div className="product-image-wrapper">
                            <img className="product-image" src={item.thumbnail} alt={item.title} />
                        </div>
                        <div className="product-info">
                            <h3 className="product-title">{item.title}</h3>
                            <p className="product-price">R$ {item.price.toFixed(2)}</p>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}


export default ProductCard