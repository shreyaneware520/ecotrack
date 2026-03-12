import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="app-footer">
      <div className="footer-content">
        <p>&copy; {new Date().getFullYear()} Antigravity Smart Waste</p>
        <p className="footer-sub">Making our city cleaner, together.</p>
      </div>
    </footer>
  );
};

export default Footer;
