import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FaBars, FaTimes, FaLeaf } from 'react-icons/fa'
import './Navbar.css'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [location])

  const navLinks = [
    { to: '/', label: 'Início' },
    { to: '/sobre', label: 'Sobre' },
    { to: '/terapia-integrativa', label: 'Terapia Integrativa' },
    { to: '/tecnicas', label: 'Técnicas' },
    { to: '/pacotes', label: 'Pacotes' },
    { to: '/contato', label: 'Contato' },
  ]

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand">
          <FaLeaf className="navbar__brand-icon" />
          <span>Terapia Integrativa</span>
        </Link>

        <nav className={`navbar__menu${isOpen ? ' navbar__menu--open' : ''}`}>
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`navbar__link${location.pathname === link.to ? ' navbar__link--active' : ''}`}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/contato" className="btn btn-primary btn-sm navbar__cta">
            Agendar Sessão
          </Link>
        </nav>

        <button
          className="navbar__toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Menu"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {isOpen && <div className="navbar__backdrop" onClick={() => setIsOpen(false)} />}
    </header>
  )
}
