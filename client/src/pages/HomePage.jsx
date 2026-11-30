import { useState, useEffect } from 'react';
import axios from 'axios';
import SearchBar from '../components/SearchBar';
import BookGrid from '../components/BookGrid';

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [genreId, setGenreId] = useState('');
  const [genres, setGenres] = useState([]);

  // Fetch genres for the filter dropdown
  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/genres`)
      .then((res) => setGenres(res.data))
      .catch((err) => console.error('Failed to load genres', err));
  }, []);

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>Library Catalog</h1>
      
      {/* Search and Filter Controls */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        <SearchBar onSearch={setSearchQuery} />
        
        <select 
          value={genreId} 
          onChange={(e) => setGenreId(e.target.value)}
          style={{ padding: '0.5rem' }}
        >
          <option value="">All Genres</option>
          {genres.map((g) => (
            <option key={g.id} value={g.id}>{g.name}</option>
          ))}
        </select>
      </div>

      {/* Grid handles the fetching and rendering */}
      <BookGrid search={searchQuery} genreId={genreId} />
    </div>
  );
}
