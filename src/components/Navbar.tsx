import React from 'react';
import './Navbar.css';

const Navbar: React.FC = () => {
  return (
    <nav className="navbar">
      <div className="navbar-content">
        <a href="/" className="navbar-logo">
          <span className="dog-icon">🐾</span>
          <span className="logo-text">DogLife</span>
        </a>
        <ul className="navbar-links">
          <li><a href="#breeds">Breeds</a></li>
          <li><a href="#accessories">Accessories</a></li>
          <li><a href="#adoption">Adoption</a></li>
          <li><a href="#support">Support</a></li>
        </ul>
        <div className="navbar-actions">
          <a href="#search" className="nav-icon">🔍</a>
          <a href="#cart" className="nav-icon">👜</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
