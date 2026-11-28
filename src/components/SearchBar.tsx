import "./SearchBar.css"

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  onClear: () => void
}

function SearchBar({ value, onChange, onClear }: SearchBarProps) {
  return (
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
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button
          className="search-clear"
          type="button"
          onClick={onClear}
          aria-label="Limpar busca"
        >
          ×
        </button>
      )}
    </div>
  )
}

export default SearchBar
