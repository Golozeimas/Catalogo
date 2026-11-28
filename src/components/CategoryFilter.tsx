import "./CategoryFilter.css"

interface CategoryFilterProps {
  categories: string[]
  selectedCategory: string
  onChange: (category: string) => void
}

function formatCategory(category: string) {
  const formatted = category.replace(/-/g, " ")
  return formatted.charAt(0).toUpperCase() + formatted.slice(1)
}

function CategoryFilter({
  categories,
  selectedCategory,
  onChange,
}: CategoryFilterProps) {
  return (
    <select
      className="category-select"
      aria-label="Filtrar por categoria"
      value={selectedCategory}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="">Todas as categorias</option>
      {categories.map((category) => (
        <option key={category} value={category}>
          {formatCategory(category)}
        </option>
      ))}
    </select>
  )
}

export default CategoryFilter
