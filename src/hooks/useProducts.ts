import { useEffect, useState } from "react"
import toast from "react-hot-toast"
import { fetchProducts } from "../services/productService"
import type Product from "../types/Product"

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await fetchProducts()
        setProducts(data)
        toast.success("Carregou os produtos com sucesso!")
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Erro ao carregar os produtos."
        setError(message)
        toast.error("Não carregou os produtos!")
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [retryCount])

  function retry() {
    setLoading(true)
    setError(null)
    setRetryCount((count) => count + 1)
  }

  return { products, loading, error, retry }
}
