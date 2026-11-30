import { useState, useEffect } from 'react';

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    // Debounce: Wait 400ms after the user stops typing
    const timer = setTimeout(() => {
      onSearch(query);
    }, 400);

    // Cleanup: Cancel the previous timer if the user types again
    return () => clearTimeout(timer);
  }, [query, onSearch]);

  return (
    <input
      type="text"
      placeholder="Search by title or author..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      style={{ padding: '0.5rem', width: '100%', maxWidth: '400px', marginBottom: '1rem' }}
    />
  );
}
