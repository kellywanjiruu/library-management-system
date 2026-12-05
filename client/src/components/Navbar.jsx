import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { ReadingListContext } from '../context/ReadingListContext';

export default function Navbar() {
  const { token, logout } = useContext(AuthContext);
  const { readingList } = useContext(ReadingListContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={{ padding: '1rem', backgroundColor: '#333', color: 'white', display: 'flex', gap: '1rem', justifyContent: 'space-between', alignItems: 'center' }}>
      <div style={{ display: 'flex', gap: '1rem' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
        <Link to="/reading-list" style={{ color: 'white', textDecoration: 'none' }}>Reading List ({readingList.length})</Link>
        <Link to="/booking" style={{ color: 'white', textDecoration: 'none' }}>Book a Space</Link>
      </div>
      <div>
        {token ? (
          <button onClick={handleLogout} style={{ cursor: 'pointer', padding: '0.5rem 1rem' }}>Logout</button>
        ) : (
          <Link to="/login" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>Login</Link>
        )}
      </div>
    </nav>
  );
}
