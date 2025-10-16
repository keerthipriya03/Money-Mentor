import React from 'react'
import { Link } from "react-router-dom";
import LanguageSelector from './LanguageSelector'
import { useTranslation } from "react-i18next"

function Navbar() {

  const { t } = useTranslation();

  return (
    // <nav className='navbar' style={styles.top}>
    // <h2 style={{textAlign:'center' , color:'white'}}>💰 {t('title')}</h2>
    // <div style={styles.nav}>
    //   <ul class="nav nav-tabs">
    //     <li class="nav-item">
    //         <Link className="nav-link" aria-current="page" to="/">Home</Link>
    //     </li>
    //     <li class="nav-item">
    //         <Link className="nav-link" to="/about">About</Link>
    //     </li>
    //     <li class="nav-item">
    //         <Link className="nav-link" to="/emi-calculator">Emi-Calculator</Link>
    //     </li>
    //     <li class="nav-item">
    //         <Link className="nav-link" to="/interest-calculator">Interest-Calculator</Link>
    //     </li>
    // </ul>
    // <LanguageSelector />
    // </div>
    // </nav>
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top" style={{ zIndex: 1000 }}>
  <div className="container-fluid">
    <Link className="navbar-brand" to="/" style={{ fontSize: '1.5rem' }}>
      💰 {t('title')}
    </Link>

    <button
      className="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarContent"
      aria-controls="navbarContent"
      aria-expanded="false"
      aria-label="Toggle navigation"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    <div className="collapse navbar-collapse" id="navbarContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link className="nav-link" to="/">{t('home')}</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/about">{t('about')}</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/emi-calculator">{t('emiCalculator')}</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/interest-calculator">{t('interestCalculator')}</Link>
        </li>
      </ul>
      <LanguageSelector />
    </div>
  </div>
</nav>
  );
}

// const styles = {
//   nav: { display: "flex", justifyContent: "space-between", padding: "10px 20px", background: "#222", color: "#fff", alignItems: "center", gap: "15px", innerWidth:"100%", rightmargin:"0" },
  
// };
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

export default Navbar

