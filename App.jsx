import { Link, NavLink, Outlet, Route, Routes, useParams, useSearchParams } from 'react-router-dom'
import { books } from './books.js'
import BookCard from './BookCard.jsx'

function Home() {
  return (
    <main className="welcome">
      <p className="eyebrow">WELCOME TO</p>
      <h1>Book Library</h1>
      <p>Explore the library catalogue and find your next book.</p>
      <Link className="primary-button" to="/books">Browse the catalog</Link>
    </main>
  )
}

function Catalog() {
  const [searchParams] = useSearchParams()
  const genre = searchParams.get('genre')

  return (
    <main className="page">
      <p className="eyebrow">LIBRARY COLLECTION</p>
      <h1>Book catalog</h1>
      {genre && <p className="selected-genre">Selected genre: {genre.toLowerCase()}</p>}
      <nav className="filters" aria-label="Filter by genre">
        <Link to="/books">All books</Link>
        <Link to="/books?genre=fiction">Fiction</Link>
        <Link to="/books?genre=science">Science</Link>
      </nav>
      <section className="book-grid">
        {books.map(book => <BookCard key={book.id} {...book} />)}
      </section>
      <Outlet />
    </main>
  )
}

function BookDetail() {
  const { id } = useParams()
  const book = books.find(item => item.id === id)

  if (!book) {
    return <section className="detail-panel"><h2>Book not found</h2><Link to="/books">Back to catalog</Link></section>
  }

  return (
    <section className="detail-panel">
      <p className="eyebrow">BOOK DETAILS</p>
      <h2>{book.title}</h2>
      <p><strong>Book ID:</strong> {id}</p>
      <p><strong>Author:</strong> {book.author}</p>
      <p><strong>Genre:</strong> {book.genre}</p>
      <p><strong>Availability:</strong> {book.availability}</p>
      <Link to="/books">Back to catalog</Link>
    </section>
  )
}

function Layout() {
  return (
    <>
      <header className="site-header">
        <Link className="brand" to="/">📚 Book Library</Link>
        <nav>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/books">Catalog</NavLink>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/books" element={<Catalog />}>
          <Route path=":id" element={<BookDetail />} />
        </Route>
        <Route path="*" element={<main className="page"><h1>Page not found</h1><Link to="/">Return home</Link></main>} />
      </Routes>
      <footer>Book Library · React + Vite</footer>
    </>
  )
}

export default function App() {
  return <Layout />
}
