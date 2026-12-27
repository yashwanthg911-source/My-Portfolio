
import { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import './Navbar.css'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

const navLinks = [
  { name: 'Home', link: '#home' },
  { name: 'About', link: '#about' },
  { name: 'Skills', link: '#skills' },
  { name: 'Certifications', link: '#certifications' },
  { name: 'Projects', link: '#projects' },
  { name: 'Experience', link: '#experience' },
]

  const closeMenu = () => setMenuOpen(false)

  return (
    <nav className="navbar">
      <div className="nav-container">

        <a href="#home" className="nav-logo" onClick={closeMenu}>
          YG<span>.</span>
        </a>

        <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
          {navLinks.map((item, index) => (
            <a
              key={index}
              href={item.link}
              onClick={closeMenu}
              className={index === 0 ? 'active-link' : ''}
            >
              {item.name}
            </a>
          ))}

          <a
            href="#contact"
            className="mobile-contact"
            onClick={closeMenu}
          >
            Contact Me <ArrowUpRight size={16} />
          </a>
        </div>

        <a href="#contact" className="nav-contact">
          Let's Talk <ArrowUpRight size={17} />
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </div>
    </nav>
  )
}

export default Navbar
