import Container from '../ui/Container.jsx'
import Reveal from '../ui/Reveal.jsx'
import { whoWeAre } from '../../data/about.js'

export default function WhoWeAre() {
  return (
    <section className="section who" id="who-we-are" aria-labelledby="who-title">
      <Container>
        <div className="who__grid">
          <div className="who__lead">
            <Reveal>
              <p className="eyebrow">{whoWeAre.eyebrow}</p>
              <h2 className="who__statement" id="who-title">
                {whoWeAre.statement}
              </h2>
            </Reveal>

            <Reveal delay={120}>
              <ul className="who__facets">
                {whoWeAre.facets.map((facet) => (
                  <li key={facet.label} className="facet">
                    <span className="facet__label">{facet.label}</span>
                    <span className="facet__value">{facet.value}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="who__body">
            {whoWeAre.paragraphs.map((paragraph, index) => (
              <Reveal key={paragraph} delay={index * 120}>
                <p className="who__paragraph">{paragraph}</p>
              </Reveal>
            ))}

            <Reveal delay={240}>
              <div className="who__vision">
                <span className="who__vision-label">
                  {whoWeAre.visionLabel}
                </span>
                <p className="who__vision-text">{whoWeAre.vision}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  )
}
