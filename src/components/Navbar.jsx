import React from 'react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <a href="#home" className="navbar-logo">
          <span className="logo-emoji">📦⚡</span>
          <div className="logo-text">
            <span className="logo-main">Kriya Jastip</span>
            <span className="logo-sub">AUTOMATE YOUR TRIP</span>
          </div>
        </a>

        <ul className="navbar-links">
          <li><a href="#features">Features</a></li>
          <li><a href="#pricing">Pricing</a></li>
          <li className="nav-btn-wrapper">
            <a href="#trial" className="btn btn-primary nav-cta">
              Start Free Trial
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
