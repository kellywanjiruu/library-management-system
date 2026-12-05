import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { ReadingListContext } from '../context/ReadingListContext';

export default function BookCard({ book }) {
  const { readingList, dispatch } = useContext(ReadingListContext);
  const isAdded = readingList.find((b) => b.id === book.id);

  return (
    <div style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px', margin: '0.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div>
        <h3>{book.title}</h3>
        <p><strong>Author:</strong> {book.author}</p>
        <p><strong>Genre:</strong> {book.genre?.name || 'Unknown'}</p>
      </div>
      <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
        <Link to={`/books/${book.id}`} style={{ color: 'blue', textDecoration: 'underline' }}>
          View Details
        </Link>
        <button 
          onClick={() => dispatch({ type: 'ADD_BOOK', payload: book })}
          disabled={isAdded}
          style={{ cursor: isAdded ? 'not-allowed' : 'pointer', padding: '0.2rem 0.5rem' }}
        >
          {isAdded ? 'Added ✓' : 'Add to List'}
        </button>
      </div>
    </div>
  );
}
