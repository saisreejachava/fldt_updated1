import { Link } from 'react-router-dom'

type Props = {
  /** Extra class names (e.g. placement modifiers). */
  className?: string
  to?: string
  imageUrl?: string
  title?: string
  subtitle?: string
}

const DEFAULT_IMG = 'https://picsum.photos/seed/team1/96/96'

export function PeopleCornerChip({
  className = '',
  to = '/people',
  imageUrl = DEFAULT_IMG,
  title = 'Meet the team',
  subtitle = 'Researchers & planners · FLDT',
}: Props) {
  return (
    <Link to={to} className={['people-corner-chip', className].filter(Boolean).join(' ')}>
      <img
        className="people-corner-chip__thumb"
        src={imageUrl}
        alt=""
        width={44}
        height={44}
        loading="lazy"
        decoding="async"
      />
      <span className="people-corner-chip__text">
        <span className="people-corner-chip__title">{title}</span>
        <span className="people-corner-chip__sub">{subtitle}</span>
      </span>
    </Link>
  )
}
