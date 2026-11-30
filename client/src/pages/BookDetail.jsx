import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

export default function BookDetail() {
  const { id } = useParams(); // Extract the dynamic :id from the URL
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/books/${id}`)
      .then((res) => setBook(res.data))
      .catch((err) => setError('Book not found.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p style={{ padding: '2rem' }}>Loading book details...</p>;
  if (error) return <p style={{ padding: '2rem', color: 'red' }}>{error}</p>;
  if (!book) return null;

  return (
    <div style={{ padding: '2rem', maxWidth: '600px', margin: '0 auto' }}>
      <Link to="/">← Back to Catalog</Link>
      <h1>{book.title}</h1>
      <h3>by {book.author}</h3>
      <p><strong>Genre:</strong> {book.genre?.name || 'Unknown'}</p>
      <p><strong>ISBN:</strong> {book.isbn}</p>
      <p><strong>Available Copies:</strong> {book.availableCopies} / {book.totalCopies}</p>
      {book.coverImage && (
        <img src={book.coverImage} alt={book.title} style={{ maxWidth: '100%', marginTop: '1rem', borderRadius: '8px' }} />
      )}
    </div>
  );
}
