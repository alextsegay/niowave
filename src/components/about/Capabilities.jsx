import Container from '../ui/Container.jsx'
import Reveal from '../ui/Reveal.jsx'
import { capabilities } from '../../data/about.js'

export default function Capabilities() {
  return (
    <section
      className="section capabilities"
      id="capabilities"
      aria-labelledby="capabilities-title"
    >
      <Container>
        <Reveal className="capabilities__intro">
          <p className="eyebrow">Our capabilities</p>
          <h2 className="capabilities__title" id="capabilities-title">
            Four disciplines that{' '}
            <span className="gradient-text">compound.</span>
          </h2>
          <p className="capabilities__lede">
            Most projects need more than one of these. We scope them together,
            so the brand, the film and the interface read as one company rather
            than four separate vendors.
          </p>
        </Reveal>

        <ul className="capabilities__list">
          {capabilities.map((capability, index) => (
            <Reveal
              as="li"
              key={capability.title}
              className="capability"
              delay={index * 70}
            >
              <span className="capability__index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="capability__title">{capability.title}</h3>
              <div className="capability__detail">
                <p className="capability__text">{capability.summary}</p>
                <ul className="capability__items">
                  {capability.items.map((item) => (
                    <li key={item} className="capability__item">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}
