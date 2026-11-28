import axios from "axios"
import type Product from "../types/Product"

const PRODUCTS_API_URL = "https://dummyjson.com/products?limit=0&delay=2000"

interface ProductsResponse {
  products: Product[]
}

export async function fetchProducts(): Promise<Product[]> {
  const response = await axios.get<ProductsResponse>(PRODUCTS_API_URL)

  if (response.status !== 200) {
    throw new Error(`Erro na API: ${response.status} ${response.statusText}`)
  }

  return response.data.products
}
