import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

export function SectionHeading({
  eyebrow,
  title,
  intro,
  id,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
}) {
  return (
    <Reveal className="mb-10 max-w-2xl md:mb-12">
      <p className="eyebrow">
        <span className="h-px w-6 bg-current" aria-hidden />
        {eyebrow}
      </p>
      <h2 id={id} className="h2 mt-3">
        {title}
      </h2>
      {intro && <p className="muted mt-4 text-base sm:text-[17px]">{intro}</p>}
    </Reveal>
  );
}
