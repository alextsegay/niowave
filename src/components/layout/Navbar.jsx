import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import Container from '../ui/Container.jsx'
import ButtonLink from '../ui/ButtonLink.jsx'
import { navLinks, primaryCta, siteName } from '../../data/site.js'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  return (
    <header className="site-header">
      <Container className="site-header__inner">
        <NavLink
          to="/"
          className="brand"
          end
          onClick={() => setIsOpen(false)}
          aria-label={`${siteName} home`}
        >
          <span className="brand__mark">{siteName}</span>
        </NavLink>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={isOpen}
          aria-controls="primary-nav"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className="nav-toggle__bars" aria-hidden="true" />
        </button>

        <nav
          id="primary-nav"
          className={`nav${isOpen ? ' is-open' : ''}`}
          aria-label="Primary"
        >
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

          <ButtonLink to={primaryCta.to} className="nav__cta">
            {primaryCta.label}
          </ButtonLink>
        </nav>
      </Container>
    </header>
  )
}
