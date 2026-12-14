import { Link } from 'react-router-dom'

export default function BookCard({ id, title, author, genre, availability, url }) {
  return (
    <article className="book-card">
      <p className="book-id">{id}</p>
      <h2>{title}</h2>
      <p><strong>Author:</strong> {author}</p>
      <p><strong>Genre:</strong> {genre}</p>
      <p>
        <strong>Availability:</strong>{' '}
        <span className={availability === 'Available' ? 'available' : 'on-loan'}>
          {availability}
        </span>
      </p>
      <Link className="book-link" to={url}>View book</Link>
    </article>
  )
}
