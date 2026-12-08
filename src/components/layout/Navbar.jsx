import { NavLink } from 'react-router-dom'
import Container from '../ui/Container.jsx'
import { navLinks, siteName } from '../../data/site.js'

export default function Navbar() {
  return (
    <header className="site-header">
      <Container className="site-header__inner">
        <NavLink to="/" className="brand" end>
          <span className="brand__mark">{siteName}</span>
        </NavLink>

        <nav className="nav" aria-label="Primary">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                isActive ? 'nav__link is-active' : 'nav__link'
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </Container>
    </header>
  )
}
