import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p className="footer-disclaimer">
          1. Adoption availability may vary by region. Terms and conditions apply.
        </p>
        <div className="footer-links-grid">
          <div className="footer-column">
            <h3>Explore</h3>
            <ul>
              <li><a href="#breeds">All Breeds</a></li>
              <li><a href="#puppies">Puppies</a></li>
              <li><a href="#senior">Senior Dogs</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h3>Services</h3>
            <ul>
              <li><a href="#grooming">Grooming</a></li>
              <li><a href="#training">Training</a></li>
              <li><a href="#health">Health</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h3>Support</h3>
            <ul>
              <li><a href="#help">Help Center</a></li>
              <li><a href="#contact">Contact Us</a></li>
              <li><a href="#legal">Legal</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 DogLife Inc. All rights reserved. Built with Blue.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
