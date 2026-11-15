
import { Link } from 'react-router-dom'

function BookCard({ book }) {
  return (
    <article className="book-card">
      <h3>{book.title}</h3>

      <p>Author: {book.author}</p>

      <p>Genre: {book.genre?.name || 'Uncategorized'}</p>

      <Link to={`/books/${book.id}`}>
        View details
      </Link>
    </article>
  )
}

export default BookCard
