import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import '../styles/Header.css'

function Header({ onLogoClick }) {
  const location = useLocation()

  const handleLogoClick = (e) => {
    e.preventDefault()
    if (onLogoClick) {
      onLogoClick()
    }
  }

  const isActive = (path) => {
    return location.pathname === path ? 'nav-link active' : 'nav-link'
  }

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <a href="#" onClick={handleLogoClick} className="logo">JOHN DOE</a>
          <nav className="nav">
            <Link to="/" className={isActive('/')}>HOME</Link>
            <Link to="/services" className={isActive('/services')}>SERVICES</Link>
            <Link to="/portfolio" className={isActive('/portfolio')}>PORTFOLIO</Link>
            <Link to="/contact" className={isActive('/contact')}>CONTACT</Link>
            <Link to="/mentions-legales" className={isActive('/mentions-legales')}>MENTIONS LÉGALES</Link>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header

