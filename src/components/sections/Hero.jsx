import Container from '../ui/Container.jsx'
import ButtonLink from '../ui/ButtonLink.jsx'
import { heroContent, siteName } from '../../data/site.js'

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__glow" aria-hidden="true" />

      <Container className="hero__inner">
        <p className="eyebrow hero__eyebrow">{heroContent.eyebrow}</p>

        <h1 className="hero__title" id="hero-title">
          Digital experiences with{' '}
          <span className="gradient-text">momentum.</span>
        </h1>

        <p className="hero__lede">{heroContent.lede}</p>

        <div className="hero__actions">
          <ButtonLink to={heroContent.primaryAction.to}>
            {heroContent.primaryAction.label}
          </ButtonLink>
          <ButtonLink to={heroContent.secondaryAction.to} variant="secondary">
            {heroContent.secondaryAction.label}
          </ButtonLink>
        </div>

        <ul className="hero__tags" aria-label={`${siteName} capabilities`}>
          {heroContent.tags.map((tag) => (
            <li key={tag} className="hero__tag">
              {tag}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
