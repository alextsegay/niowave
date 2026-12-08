import Section from '../ui/Section.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import { introContent } from '../../data/site.js'

export default function AgencyIntro() {
  return (
    <Section className="intro" id="about">
      <div className="intro__grid">
        <SectionHeading
          eyebrow={introContent.eyebrow}
          title={introContent.title}
          id="intro-title"
        />

        <div className="intro__body">
          {introContent.paragraphs.map((paragraph) => (
            <p key={paragraph} className="intro__paragraph">
              {paragraph}
            </p>
          ))}

          <ul className="intro__pillars">
            {introContent.pillars.map((pillar) => (
              <li key={pillar.title} className="pillar">
                <h3 className="pillar__title">{pillar.title}</h3>
                <p className="pillar__text">{pillar.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
