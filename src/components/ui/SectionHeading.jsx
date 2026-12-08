export default function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  className = '',
  level = 2,
}) {
  const Heading = level === 3 ? 'h3' : 'h2'

  return (
    <div className={`section-heading ${className}`.trim()}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <Heading className="section-heading__title" id={id}>
        {title}
      </Heading>
      {description ? (
        <p className="section-heading__text">{description}</p>
      ) : null}
    </div>
  )
}
