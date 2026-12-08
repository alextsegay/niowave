import Container from '../ui/Container.jsx'
import Reveal from '../ui/Reveal.jsx'
import AbstractField from './AbstractField.jsx'
import { philosophy } from '../../data/about.js'

export default function Philosophy() {
  return (
    <section
      className="section philosophy"
      id="philosophy"
      aria-labelledby="philosophy-title"
    >
      <div className="philosophy__aurora" aria-hidden="true" />

      <Container>
        <div className="philosophy__grid">
          <div className="philosophy__intro">
            <Reveal>
              <p className="eyebrow">{philosophy.eyebrow}</p>
              <h2 className="philosophy__title" id="philosophy-title">
                {philosophy.titleLead}{' '}
                <span className="gradient-text">{philosophy.titleAccent}</span>
              </h2>
              <p className="philosophy__lede">{philosophy.lede}</p>
            </Reveal>
          </div>

          <Reveal className="philosophy__visual" delay={120}>
            <AbstractField variant="orbit" strength={22} />
          </Reveal>
        </div>

        <ul className="philosophy__principles">
          {philosophy.principles.map((principle, index) => (
            <Reveal
              as="li"
              key={principle.title}
              className="principle"
              delay={index * 110}
            >
              <span className="principle__index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="principle__title">{principle.title}</h3>
              <p className="principle__text">{principle.text}</p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}
