import React from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Interest from './components/Interest'
import Emi from './components/Emi'
import History from './pages/History'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'

// Main App component

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/interest-calculator" element={<Interest />} />
        <Route path="/emi-calculator" element={<Emi />} />
        <Route path="/history" element={<History />} />
      </Routes>
    </Router>
    // <div>
    //   <div className="container mt-5">
    //     <h1>Interest Calculator</h1>
    //   </div>
    //   <div className="container mt-3">
    //     <p>Calculate your interest with ease!</p>
    //   </div>
    // </div>
  )
}

export default App
