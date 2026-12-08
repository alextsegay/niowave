import Section from '../ui/Section.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import { processSteps } from '../../data/site.js'

export default function Process() {
  return (
    <Section className="process" id="process">
      <SectionHeading
        eyebrow="Our process"
        title="Four phases, clearly defined."
        description="Every project runs the same way, so you always know what is happening now and what comes next."
      />

      <ol className="process__list">
        {processSteps.map((step, index) => (
          <li key={step.title} className="process-step">
            <span className="process-step__number" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="process-step__body">
              <h3 className="process-step__title">{step.title}</h3>
              <p className="process-step__text">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
