import Section from '../ui/Section.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import ButtonLink from '../ui/ButtonLink.jsx'
import { services } from '../../data/site.js'

export default function ServicesOverview() {
  return (
    <Section className="services" id="services">
      <SectionHeading
        eyebrow="What we do"
        title="Four disciplines, one continuous process."
        description="Most projects need more than one of these. We scope them together so the brand, the site and the product feel like the same company."
      />

      <ul className="services__grid">
        {services.map((service, index) => (
          <li key={service.title} className="service-card">
            <span className="service-card__index" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="service-card__title">{service.title}</h3>
            <p className="service-card__text">{service.summary}</p>
            <ul className="service-card__list">
              {service.items.map((item) => (
                <li key={item} className="service-card__item">
                  {item}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      <div className="services__footer">
        <ButtonLink to="/services" variant="secondary">
          Explore services
        </ButtonLink>
      </div>
    </Section>
  )
}
