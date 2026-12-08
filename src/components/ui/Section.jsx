import Container from './Container.jsx'

export default function Section({ className = '', contained = true, children }) {
  const classes = `section ${className}`.trim()

  if (!contained) {
    return <section className={classes}>{children}</section>
  }

  return (
    <section className={classes}>
      <Container>{children}</Container>
    </section>
  )
}
