import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

function BookDetail() {
  const { id } = useParams()

  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchBook() {
      try {
        setLoading(true)
        setError('')

        const apiUrl = import.meta.env.VITE_API_URL
        const response = await fetch(`${apiUrl}/books/${id}`)

        if (!response.ok) {
          throw new Error('Book not found')
        }

        const data = await response.json()
        setBook(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchBook()
  }, [id])

  if (loading) return <p>Loading book details...</p>
  if (error) return <p>Error: {error}</p>
  if (!book) return <p>Book not found.</p>

  return (
    <main>
      <Link to="/">← Back to books</Link>

      <h1>{book.title}</h1>

      <p><strong>Author:</strong> {book.author}</p>
      <p><strong>Genre:</strong> {book.genre?.name || 'Uncategorized'}</p>
      <p><strong>ISBN:</strong> {book.isbn || 'Not available'}</p>

      {book.description && (
        <p><strong>Description:</strong> {book.description}</p>
      )}
    </main>
  )
}

export default BookDetail