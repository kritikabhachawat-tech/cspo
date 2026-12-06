import type { ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';
import { SectionLink } from './SectionLink';

export interface TocItem {
  id: string;
  label: string;
}

/** Shared layout for project and case-study detail pages: back link, header slot, sticky table of contents, content. */
export function DetailLayout({
  backTo,
  backLabel,
  header,
  toc,
  children,
}: {
  backTo: string;
  backLabel: string;
  header: ReactNode;
  toc: TocItem[];
  children: ReactNode;
}) {
  return (
    <article>
      <div className="relative overflow-hidden border-b border-line bg-card dark:border-dk-line dark:bg-[#101827]">
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden />
        <div className="container-x relative pb-12 pt-8 md:pb-16 md:pt-12">
          <SectionLink
            id={backTo}
            className="inline-flex min-h-[44px] items-center gap-2 text-[14px] font-semibold text-ink-muted transition-colors hover:text-navy dark:text-dk-muted dark:hover:text-white"
          >
            <ArrowLeft size={16} aria-hidden /> {backLabel}
          </SectionLink>
          <div className="mt-4">{header}</div>
        </div>
      </div>

      <div className="container-x grid gap-10 py-12 md:py-16 lg:grid-cols-[220px_1fr] lg:gap-14">
        <nav aria-label="On this page" className="hidden lg:block">
          <div className="sticky top-24">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-ink-muted dark:text-dk-muted">On this page</p>
            <ol className="mt-3 space-y-0.5 border-l border-line dark:border-dk-line">
              {toc.map((t, i) => (
                <li key={t.id}>
                  <a
                    href={`#${t.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(t.id)?.scrollIntoView({ block: 'start' });
                      history.replaceState(history.state, '', `#${t.id}`);
                    }}
                    className="-ml-px flex gap-2 border-l border-transparent py-1.5 pl-3 text-[14px] text-ink-muted transition-colors hover:border-navy hover:text-navy dark:text-dk-muted dark:hover:border-dk-text dark:hover:text-white"
                  >
                    <span className="tabular-nums opacity-60">{String(i + 1).padStart(2, '0')}</span>
                    {t.label}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>
        <div className="min-w-0 max-w-[760px]">{children}</div>
      </div>
    </article>
  );
}

export function DetailSection({ id, index, title, children }: { id: string; index: number; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="border-b border-line py-9 first:pt-0 last:border-0 dark:border-dk-line">
      <h2 id={`${id}-h`} className="flex items-baseline gap-3 text-[22px] font-bold text-navy sm:text-[24px] dark:text-white">
        <span className="font-display text-[14px] font-extrabold tabular-nums text-brand dark:text-[#7AA2F7]">
          {String(index).padStart(2, '0')}
        </span>
        {title}
      </h2>
      <div className="mt-4 text-[16px] leading-[1.75] sm:text-[17px]">{children}</div>
    </section>
  );
}

export function BulletList({ items, marker = 'dot' }: { items: string[]; marker?: 'dot' | 'number' | 'check' }) {
  return (
    <ul className="space-y-2.5">
      {items.map((it, i) => (
        <li key={it} className="flex gap-3">
          {marker === 'number' ? (
            <span className="mt-[3px] flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-page text-[12px] font-bold tabular-nums text-navy dark:bg-dk-card dark:text-dk-text">
              {i + 1}
            </span>
          ) : marker === 'check' ? (
            <span className="mt-[9px] h-2 w-2 shrink-0 rounded-sm bg-accent" aria-hidden />
          ) : (
            <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden />
          )}
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}
