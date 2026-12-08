import Section from '../ui/Section.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import { reasons } from '../../data/site.js'

export default function WhyNiowave() {
  return (
    <Section className="why">
      <SectionHeading
        eyebrow="Why Niowave"
        title="A quieter, closer way to build."
        description="No layers, no filler, no work that exists only to fill a slide. Just a focused team moving a project toward something real."
      />

      <ul className="why__grid">
        {reasons.map((reason, index) => (
          <li key={reason.title} className="why-card">
            <span className="why-card__index" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="why-card__title">{reason.title}</h3>
            <p className="why-card__text">{reason.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
