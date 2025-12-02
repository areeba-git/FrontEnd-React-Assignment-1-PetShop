import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import './Navbar.css'; // Make sure you have this CSS file

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Check authentication status on component mount and route changes
  useEffect(() => {
    checkAuthStatus();
  }, [location]); // Re-check when route changes

  const checkAuthStatus = () => {
    const token = localStorage.getItem('authToken');
    const userData = localStorage.getItem('userData');
    
    if (token && userData) {
      setIsLoggedIn(true);
      setUser(JSON.parse(userData));
    } else {
      setIsLoggedIn(false);
      setUser(null);
    }
  };

  const handleLogout = () => {
    // Clear all auth-related data
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    localStorage.removeItem('userPets');
    localStorage.removeItem('serviceHistory');
    localStorage.removeItem('serviceResults');
    
    // Reset state
    setIsLoggedIn(false);
    setUser(null);
    
    // Navigate to login page
    navigate('/login');
    
    // Close mobile menu if open
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo/Brand */}
        <div className="navbar-brand">
          <Link to={isLoggedIn ? "/dashing" : "/"} className="brand-link">
            <span className="logo">🐾</span>
            <span className="brand-name">Pupps</span>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="menu-toggle" onClick={toggleMenu}>
          <span className="hamburger">☰</span>
        </button>

        {/* Navigation Links */}
        <div className={`navbar-links ${isMenuOpen ? 'active' : ''}`}>
          {/* ALWAYS SHOWED */}
          <Link to="/home" className="nav-link" onClick={() => setIsMenuOpen(false)}>
            Home
          </Link>
          <Link to="/about" className="nav-link" onClick={() => setIsMenuOpen(false)}>
            About
          </Link>

          {/* SHOW ONLY WHEN LOGGED IN */}
          {isLoggedIn ? (
            <>
              <Link to="/dashing" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                Dashboard
              </Link>
              <Link to="/services" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                Services
              </Link>
              <Link to="/contact" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                Contact
              </Link>

              <div className="user-welcome">
                <span className="welcome-text">
                  Hi, {user?.username || 'User'}!
                </span>
              </div>
              <button 
                className="nav-link logout-btn" 
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            /* SHOW ONLY WHEN LOGGED OUT */
            <>
             
             
              <Link to="/services" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                Services
              </Link>
              <Link to="/contact" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                Contact
              </Link>
              <Link to="/signup" className="nav-link signup-btn" onClick={() => setIsMenuOpen(false)}>
                Register
              </Link>
              <Link to="/login" className="nav-link login-btn" onClick={() => setIsMenuOpen(false)}>
                Login
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;