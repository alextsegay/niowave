import Container from '../ui/Container.jsx'
import ButtonLink from '../ui/ButtonLink.jsx'
import { contactSection } from '../../data/site.js'

export default function ContactCta() {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <Container>
        <div className="cta__panel">
          <p className="eyebrow">{contactSection.eyebrow}</p>
          <h2 className="cta__title" id="cta-title">
            {contactSection.title}
          </h2>
          <p className="cta__text">{contactSection.text}</p>
          <ButtonLink to={contactSection.action.to} className="cta__action">
            {contactSection.action.label}
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}
