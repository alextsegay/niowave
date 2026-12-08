import Container from '../ui/Container.jsx'
import { siteName } from '../../data/site.js'

export default function Footer() {
  return (
    <footer className="site-footer">
      <Container>
        <p className="site-footer__text">
          © {new Date().getFullYear()} {siteName}. All rights reserved.
        </p>
      </Container>
    </footer>
  )
}
