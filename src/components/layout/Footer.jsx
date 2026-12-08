import { Link } from 'react-router-dom'
import Container from '../ui/Container.jsx'
import { footerTagline, navLinks, services, siteName } from '../../data/site.js'

export default function Footer() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Link to="/" className="brand" aria-label={`${siteName} home`}>
              <span className="brand__mark">{siteName}</span>
            </Link>
            <p className="site-footer__tagline">{footerTagline}</p>
          </div>

          <div className="site-footer__columns">
            <div className="site-footer__column">
              <h2 className="site-footer__heading">Explore</h2>
              <ul className="site-footer__list">
                {navLinks.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="site-footer__link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="site-footer__column">
              <h2 className="site-footer__heading">Capabilities</h2>
              <ul className="site-footer__list">
                {services.map((service) => (
                  <li key={service.title}>
                    <Link to="/services" className="site-footer__link">
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__text">
            © {new Date().getFullYear()} {siteName}. All rights reserved.
          </p>
          <p className="site-footer__text site-footer__text--muted">
            Studio site in development.
          </p>
        </div>
      </Container>
    </footer>
  )
}
