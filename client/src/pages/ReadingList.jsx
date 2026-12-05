import { useContext } from 'react';
import { ReadingListContext } from '../context/ReadingListContext';
import { Link } from 'react-router-dom';

export default function ReadingList() {
  const { readingList, dispatch } = useContext(ReadingListContext);

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h2>My Reading List</h2>
      {readingList.length === 0 ? <p>Your list is empty.</p> : null}
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
        {readingList.map((book) => (
          <div key={book.id} style={{ display: 'flex', justifyContent: 'space-between', border: '1px solid #ccc', padding: '1rem' }}>
            <div>
              <h3>{book.title}</h3>
              <p>{book.author}</p>
            </div>
            <button 
              onClick={() => dispatch({ type: 'REMOVE_BOOK', payload: book.id })}
              style={{ backgroundColor: 'red', color: 'white', height: 'fit-content', padding: '0.5rem' }}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
