import Section from '../ui/Section.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import ButtonLink from '../ui/ButtonLink.jsx'
import { conceptNote, conceptProjects } from '../../data/site.js'

export default function FeaturedWork() {
  return (
    <Section className="work" id="work">
      <SectionHeading
        eyebrow="Featured work"
        title="Concepts in progress."
        description="A look at the direction we are exploring while the studio's first client work is under way."
      />

      <ul className="work__grid">
        {conceptProjects.map((project) => (
          <li key={project.name} className="work-card">
            <div className="work-card__visual" aria-hidden="true">
              <span className="work-card__monogram">{project.name.charAt(0)}</span>
            </div>

            <div className="work-card__body">
              <div className="work-card__meta">
                <span className="badge">Concept</span>
                <span className="work-card__category">{project.category}</span>
              </div>
              <h3 className="work-card__title">{project.name}</h3>
              <p className="work-card__text">{project.summary}</p>
              <ul className="work-card__tags">
                {project.tags.map((tag) => (
                  <li key={tag} className="work-card__tag">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>

      <p className="work__note">{conceptNote}</p>

      <div className="work__footer">
        <ButtonLink to="/portfolio" variant="secondary">
          View portfolio
        </ButtonLink>
      </div>
    </Section>
  )
}
