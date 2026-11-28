import type Product from "../types/Product"
import "./ProductCard.css"

interface ProductCardProps {
  product: Product
}

function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="product-card">
      <div className="product-image-wrapper">
        <img
          className="product-image"
          src={product.thumbnail}
          alt={product.title}
        />
      </div>
      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        <p className="product-price">R$ {product.price.toFixed(2)}</p>
      </div>
    </div>
  )
}

export default ProductCard
