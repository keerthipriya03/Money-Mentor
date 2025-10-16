
import React from 'react';
import { Link } from "react-router-dom";
import LanguageSelector from './LanguageSelector';

function Navbar() {
  return (
    <nav className="navbar" style={styles.top}>
      <h2 style={{ textAlign: 'center', color: 'white' }}>💰 Smart Finance</h2>

      <div style={styles.nav}>
        <ul className="nav nav-tabs">
          <li className="nav-item">
            <Link className="nav-link" to="/">Home</Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link" to="/about">About</Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link" to="/emi-calculator">EMI Calculator</Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link" to="/interest-calculator">Interest Calculator</Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link" to="/history">History</Link>
          </li>
        </ul>

        {/* 🌍 Multi-language selector (stays on right side) */}
        <LanguageSelector />
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 20px",
    background: "#222",
    color: "#fff",
    width: "100%",
    gap: "15px"
  },
  top: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    zIndex: 1000,
    background: "#222",
    boxShadow: "0 2px 6px rgba(0,0,0,0.3)"
  }
};

export default Navbar;
