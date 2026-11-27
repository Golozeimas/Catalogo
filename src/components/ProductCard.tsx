import { useEffect, useState } from "react"
import axios from "axios"
import type { Product } from "../types/Product"
import Spinner from "./Spinner"
import "./ProductCard.css"
import toast from "react-hot-toast"

function ProductCard(){
    
    const[products, setProducts] = useState<Product[]>([])
    const[loading, setLoading] = useState(true)
    const[error, setError] = useState<string | null>(null)
    const[retryCount, setRetryCount] = useState(0)
    const [page, setPage] = useState(1);
    const itemsPerPage = 10; 
    

    useEffect(()=>{
        async function getAllProducts(){
            try{
                const response = await axios.get("https://dummyjson.com/products?limit=0&delay=2000")
        
                if(response.status !== 200){
                    throw new Error(`Erro na API: ${response.status} ${response.statusText}`)
                }else{
                    toast.success('Carregou os produtos com sucesso!')
                }
                setProducts(response.data.products)
            }catch(err){
                const message = err instanceof Error ? err.message : "Erro ao carregar os produtos."
                setError(message)
                toast.error('Não carregou os produtos!')
            }finally{
                setLoading(false)
            }
        }

        getAllProducts()
    }, [retryCount])

    function handleRetry(){
        setLoading(true)
        setError(null)
        setRetryCount((count) => count + 1)
    }

    if(loading){
        return <Spinner />
    }

    if(error){
        return (
            <div className="error-container" role="alert">
                <div className="error-card">
                    <h2 className="error-title">Ops! Algo deu errado</h2>
                    <p className="error-message">{error}</p>
                    <button className="error-button" type="button" onClick={handleRetry}>
                        Tentar novamente
                    </button>
                </div>
            </div>
        )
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