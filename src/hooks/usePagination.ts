import { useState } from "react"

export function usePagination<T>(items: T[], itemsPerPage: number, resetKey: string) {
  const [state, setState] = useState({ page: 1, key: resetKey })

  const page = state.key === resetKey ? state.page : 1
  const totalPages = Math.max(1, Math.ceil(items.length / itemsPerPage))
  const startIndex = (page - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const paginatedItems = items.slice(startIndex, endIndex)

  function goToPreviousPage() {
    setState({ page: Math.max(page - 1, 1), key: resetKey })
  }

  function goToNextPage() {
    setState({ page: Math.min(page + 1, totalPages), key: resetKey })
  }

  function resetPage() {
    setState({ page: 1, key: resetKey })
  }

  return {
    page,
    totalPages,
    startIndex,
    endIndex,
    paginatedItems,
    goToPreviousPage,
    goToNextPage,
    resetPage,
  }
}
