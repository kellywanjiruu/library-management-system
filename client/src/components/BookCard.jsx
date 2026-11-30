import { Link } from 'react-router-dom';

export default function BookCard({ book }) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px', margin: '0.5rem' }}>
      <h3>{book.title}</h3>
      <p><strong>Author:</strong> {book.author}</p>
      <p><strong>Genre:</strong> {book.genre?.name || 'Unknown'}</p>
      <Link to={`/books/${book.id}`} style={{ color: 'blue', textDecoration: 'underline' }}>
        View Details
      </Link>
    </div>
  );
}
