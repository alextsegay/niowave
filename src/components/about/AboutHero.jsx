import Container from '../ui/Container.jsx'
import ButtonLink from '../ui/ButtonLink.jsx'
import TextReveal from '../ui/TextReveal.jsx'
import AbstractField from './AbstractField.jsx'
import { aboutHero } from '../../data/about.js'

export default function AboutHero() {
  return (
    <section className="about-hero" aria-labelledby="about-hero-title">
      <div className="about-hero__aurora" aria-hidden="true" />
      <div className="about-hero__grid-plane" aria-hidden="true" />

      <Container className="about-hero__inner">
        <div className="about-hero__content">
          <p className="eyebrow about-hero__eyebrow">{aboutHero.eyebrow}</p>

          <h1 className="about-hero__title" id="about-hero-title">
            <TextReveal text={aboutHero.titleLead} />{' '}
            <TextReveal text={aboutHero.titleAccent} accent delay={260} />
          </h1>

          <p className="about-hero__lede">{aboutHero.lede}</p>

          <div className="about-hero__actions">
            <ButtonLink to={aboutHero.primaryAction.to}>
              {aboutHero.primaryAction.label}
            </ButtonLink>
            <a
              className="btn btn--secondary"
              href={aboutHero.secondaryAction.href}
            >
              {aboutHero.secondaryAction.label}
            </a>
          </div>

          <ul className="about-hero__meta" aria-label="Studio summary">
            {aboutHero.meta.map((item) => (
              <li key={item} className="about-hero__meta-item">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="about-hero__visual">
          <AbstractField variant="hero" strength={30} />
        </div>

        <a className="about-hero__cue" href="#who-we-are">
          <span className="about-hero__cue-label">{aboutHero.cue}</span>
          <span className="about-hero__cue-line" aria-hidden="true" />
        </a>
      </Container>
    </section>
  )
}
