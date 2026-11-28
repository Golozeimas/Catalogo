import { useEffect, useState } from "react"
import axios from "axios"
import toast from "react-hot-toast"
import type Product from "../types/Product"
import Spinner from "./Spinner"
import "./ProductCard.css"

function ProductCard(){
    
    const[products, setProducts] = useState<Product[]>([])
    const[loading, setLoading] = useState(true)
    const[error, setError] = useState<string | null>(null)
    const[retryCount, setRetryCount] = useState(0)
    const[page, setPage] = useState(1)
    const itemsPerPage = 10
    const[search, setSearch] = useState("")
    const[debouncedSearch, setDebouncedSearch] = useState("")
    const[selectedCategory, setSelectedCategory] = useState("")

    useEffect(()=>{
        async function getProducts(){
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

        getProducts()
    }, [retryCount])

    useEffect(()=>{
        function procuraProduto(){
            setDebouncedSearch(search.trim())
            setPage(1)
        }

        const debounceTimer = setTimeout(procuraProduto, 400)

        return () => clearTimeout(debounceTimer)
    }, [search])

    const categories = Array.from(new Set(products.map((item) => item.category))).sort()

    const filteredProducts = products.filter((item) => {
        const matchesCategory =
            selectedCategory === "" || item.category === selectedCategory
        const matchesSearch =
            debouncedSearch === "" ||
            item.title.toLowerCase().includes(debouncedSearch.toLowerCase())

        return matchesCategory && matchesSearch
    })

    const totalPages = Math.max(1, Math.ceil(filteredProducts.length / itemsPerPage))
    const startIndex = (page - 1) * itemsPerPage
    const endIndex = startIndex + itemsPerPage
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex)

    function formatCategory(category: string){
        const formatted = category.replace(/-/g, " ")
        return formatted.charAt(0).toUpperCase() + formatted.slice(1)
    }

    function handleCategoryChange(category: string){
        setSelectedCategory(category)
        setPage(1)
    }

    function handleRetry(){
        setLoading(true)
        setError(null)
        setPage(1)
        setRetryCount((count) => count + 1)
    }

    function handlePreviousPage(){
        setPage((currentPage) => Math.max(currentPage - 1, 1))
    }

    function handleNextPage(){
        setPage((currentPage) => Math.min(currentPage + 1, totalPages))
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
        <div className="catalog-container">
            <div className="search-container">
                <div className="filters-row">
                    <div className="search-box">
                        <svg
                            className="search-icon"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <input
                            className="search-input"
                            type="text"
                            placeholder="Buscar produto pelo nome..."
                            aria-label="Buscar produto"
                            value={search}
                            onChange={(e)=> setSearch(e.target.value)}
                        />
                        {search && (
                            <button
                                className="search-clear"
                                type="button"
                                onClick={() => setSearch("")}
                                aria-label="Limpar busca"
                            >
                                ×
                            </button>
                        )}
                    </div>

                    <select
                        className="category-select"
                        aria-label="Filtrar por categoria"
                        value={selectedCategory}
                        onChange={(e) => handleCategoryChange(e.target.value)}
                    >
                        <option value="">Todas as categorias</option>
                        {categories.map((category) => (
                            <option key={category} value={category}>
                                {formatCategory(category)}
                            </option>
                        ))}
                    </select>
                </div>

                {(debouncedSearch !== "" || selectedCategory !== "") && (
                    <p className="search-results-count">
                        {filteredProducts.length}{" "}
                        {filteredProducts.length === 1 ? "produto encontrado" : "produtos encontrados"}
                    </p>
                )}
            </div>

            {paginatedProducts.length === 0 ? (
                <div className="empty-state">
                    <p className="empty-state-text">
                        Nenhum produto encontrado com os filtros selecionados.
                    </p>
                </div>
            ) : (
                <div className="product-grid">
                    {paginatedProducts.map((item)=>{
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
            )}

            <nav className="pagination" aria-label="Paginação de produtos">
                <button
                    className="pagination-button"
                    type="button"
                    onClick={handlePreviousPage}
                    disabled={page <= 1}
                >
                    Anterior
                </button>
                <span className="pagination-info">
                    Página {page} de {totalPages}
                </span>
                <button
                    className="pagination-button"
                    type="button"
                    onClick={handleNextPage}
                    disabled={page >= totalPages}
                >
                    Próximo
                </button>
            </nav>
        </div>
    )
}


export default ProductCard