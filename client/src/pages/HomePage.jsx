import { useCallback, useEffect, useState } from 'react'
import BookGrid from '../components/BookGrid'
import SearchBar from '../components/SearchBar'

function HomePage() {
  const [search, setSearch] = useState('')
  const [genreId, setGenreId] = useState('')
  const [genres, setGenres] = useState([])

  const handleSearch = useCallback((value) => {
    setSearch(value)
  }, [])

  useEffect(() => {
    async function fetchGenres() {
      try {
        const apiUrl = import.meta.env.VITE_API_URL
        const response = await fetch(`${apiUrl}/genres`)

        if (!response.ok) {
          throw new Error('Failed to load genres')
        }

        const data = await response.json()
        setGenres(data)
      } catch (error) {
        console.error('Error loading genres:', error)
      }
    }

    fetchGenres()
  }, [])

  return (
    <main>
      <h1>Library Management System</h1>

      <SearchBar onSearch={handleSearch} />

      <label htmlFor="genre-filter">Filter by genre:</label>
      <select
        id="genre-filter"
        value={genreId}
        onChange={(event) => setGenreId(event.target.value)}
      >
        <option value="">All genres</option>

        {genres.map((genre) => (
          <option key={genre.id} value={genre.id}>
            {genre.name}
          </option>
        ))}
      </select>

      <BookGrid genreId={genreId} search={search} />
    </main>
  )
}

export default HomePage