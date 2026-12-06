import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';

/** Link to a section on the home page. Works from any route (navigates home, then scrolls). */
export function SectionLink({
  id,
  children,
  className,
  onClick,
  ariaCurrent,
}: {
  id: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  ariaCurrent?: boolean;
}) {
  return (
    <Link
      to={{ pathname: '/', hash: id === 'home' ? '' : `#${id}` }}
      state={{ scrollTo: id }}
      className={className}
      onClick={onClick}
      aria-current={ariaCurrent ? 'location' : undefined}
    >
      {children}
    </Link>
  );
}
