import Container from '../ui/Container.jsx'
import Reveal from '../ui/Reveal.jsx'
import { thinking } from '../../data/about.js'

export default function HowWeThink() {
  return (
    <section
      className="section thinking"
      id="how-we-think"
      aria-labelledby="thinking-title"
    >
      <Container>
        <div className="thinking__grid">
          <Reveal className="thinking__intro">
            <p className="eyebrow">{thinking.eyebrow}</p>
            <h2 className="thinking__title" id="thinking-title">
              {thinking.titleLead}{' '}
              <span className="gradient-text">{thinking.titleAccent}</span>
            </h2>
            <p className="thinking__lede">{thinking.lede}</p>
          </Reveal>

          <ol className="thinking__list">
            {thinking.steps.map((step, index) => (
              <Reveal
                as="li"
                key={step.title}
                className="thinking-step"
                delay={index * 90}
              >
                <span className="thinking-step__number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="thinking-step__title">{step.title}</h3>
                <p className="thinking-step__text">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal delay={120}>
          <p className="thinking__note">{thinking.note}</p>
        </Reveal>
      </Container>
    </section>
  )
}
