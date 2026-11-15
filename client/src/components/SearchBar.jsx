import { useEffect, useState } from 'react'

function SearchBar({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    const timeout = setTimeout(() => {
      onSearch(searchTerm)
    }, 500)

    return () => clearTimeout(timeout)
  }, [searchTerm, onSearch])

  return (
    <input
      type="text"
      placeholder="Search by book title or author..."
      value={searchTerm}
      onChange={(event) => setSearchTerm(event.target.value)}
      aria-label="Search books by title or author"
    />
  )
}

export default SearchBar