import { useState } from "react"
import CategoryFilter from "../components/CategoryFilter"
import ErrorState from "../components/ErrorState"
import Pagination from "../components/Pagination"
import ProductCard from "../components/ProductCard"
import SearchBar from "../components/SearchBar"
import Spinner from "../components/Spinner"
import { useDebounce } from "../hooks/useDebounce"
import { usePagination } from "../hooks/usePagination"
import { useProducts } from "../hooks/useProducts"
import "./CatalogPage.css"

const ITEMS_PER_PAGE = 10

function CatalogPage() {
  const { products, loading, error, retry } = useProducts()
  const [search, setSearch] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("")

  const debouncedSearch = useDebounce(search.trim(), 400)

  const categories = Array.from(
    new Set(products.map((item) => item.category))
  ).sort()

  const filteredProducts = products.filter((item) => {
    const matchesCategory =
      selectedCategory === "" || item.category === selectedCategory
    const matchesSearch =
      debouncedSearch === "" ||
      item.title.toLowerCase().includes(debouncedSearch.toLowerCase())

    return matchesCategory && matchesSearch
  })

  const filterKey = `${debouncedSearch}::${selectedCategory}`
  const {
    page,
    totalPages,
    paginatedItems,
    goToPreviousPage,
    goToNextPage,
    resetPage,
  } = usePagination(filteredProducts, ITEMS_PER_PAGE, filterKey)

  function handleCategoryChange(category: string) {
    setSelectedCategory(category)
    resetPage()
  }

  function handleRetry() {
    resetPage()
    retry()
  }

  if (loading) {
    return <Spinner />
  }

  if (error) {
    return <ErrorState message={error} onRetry={handleRetry} />
  }

  const hasActiveFilters = debouncedSearch !== "" || selectedCategory !== ""

  return (
    <main className="catalog-container">
      <section className="filters-section" aria-label="Filtros de produtos">
        <div className="filters-row">
          <SearchBar
            value={search}
            onChange={setSearch}
            onClear={() => setSearch("")}
          />
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onChange={handleCategoryChange}
          />
        </div>

        {hasActiveFilters && (
          <p className="search-results-count">
            {filteredProducts.length}{" "}
            {filteredProducts.length === 1
              ? "produto encontrado"
              : "produtos encontrados"}
          </p>
        )}
      </section>

      {paginatedItems.length === 0 ? (
        <div className="empty-state">
          <p className="empty-state-text">
            Nenhum produto encontrado com os filtros selecionados.
          </p>
        </div>
      ) : (
        <section className="product-grid" aria-label="Lista de produtos">
          {paginatedItems.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </section>
      )}

      <Pagination
        page={page}
        totalPages={totalPages}
        onPrevious={goToPreviousPage}
        onNext={goToNextPage}
      />
    </main>
  )
}

export default CatalogPage
