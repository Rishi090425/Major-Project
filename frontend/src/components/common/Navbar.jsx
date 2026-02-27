import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import './Navbar.css';

const Navbar = () => {
  const { user, token, logout, updateWatchlist } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className={`navbar ${isDarkMode ? 'dark-mode' : 'light-mode'}`}>
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          📈 Stock Dashboard
        </Link>

        <div className="navbar-menu">
          {token ? (
            <>
              <span className="navbar-user">
                Welcome, <strong>{user?.username}</strong>
              </span>

              <Link to="/dashboard" className="navbar-link">
                Dashboard
              </Link>

              {user?.role === 'admin' ? (
                <Link to="/admin" className="navbar-link admin-link">
                  Admin Panel
                </Link>
              ) : (
                <Link to="/trading" className="navbar-link">
                  Trading
                </Link>
              )}

              <Link to="/watchlist" className="navbar-link">
                Watchlist ({user?.watchlist?.length || 0})
              </Link>

              <button className="navbar-theme-btn" onClick={toggleTheme}>
                {isDarkMode ? '☀️ Light' : '🌙 Dark'}
              </button>

              <button className="navbar-logout" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="navbar-link">
                Login
              </Link>
              <Link to="/signup" className="navbar-link signup-link">
                Sign Up
              </Link>
              <button className="navbar-theme-btn" onClick={toggleTheme}>
                {isDarkMode ? '☀️ Light' : '🌙 Dark'}
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
