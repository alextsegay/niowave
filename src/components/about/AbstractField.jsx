import useParallax from '../../hooks/useParallax.js'

export default function AbstractField({ variant = 'hero', strength = 26 }) {
  const ref = useParallax(strength)

  return (
    <div
      ref={ref}
      className={`abstract abstract--${variant}`}
      aria-hidden="true"
    >
      <span className="abstract__glow abstract__glow--blue" />
      <span className="abstract__glow abstract__glow--violet" />
      <span className="abstract__ring" />
      <span className="abstract__orb abstract__orb--lg" />
      <span className="abstract__orb abstract__orb--sm" />
      <span className="abstract__plate" />
      <span className="abstract__beam" />
    </div>
  )
}
