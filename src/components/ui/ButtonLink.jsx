import { Link } from 'react-router-dom'

export default function ButtonLink({
  to,
  variant = 'primary',
  className = '',
  children,
  ...rest
}) {
  return (
    <Link to={to} className={`btn btn--${variant} ${className}`.trim()} {...rest}>
      {children}
    </Link>
  )
}
