import React from 'react';

function Navbar() {
  return (
    <nav className="navbar">
      {/* Updated Brand Name */}
      <div className="logo">🍰 Concu</div>
      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#menu">Menu</a></li>
        <li><a href="#about">Story</a></li>
        <li><a href="#contact" className="btn-book">Book a Table</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;