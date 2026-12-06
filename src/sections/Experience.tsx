import { lazy, Suspense } from 'react';
import { Info, Trophy } from 'lucide-react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { experience, leadership } from '../data/experience';

const ExperienceChart = lazy(() => import('./ExperienceChart'));

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="border-t border-line bg-card py-20 dark:border-dk-line dark:bg-[#101827] md:py-28">
      <div className="container-x">
        <SectionHeading
          id="experience-title"
          eyebrow="Experience"
          title="Professional experience"
          intro="Four internships across product management, growth strategy, marketing and business intelligence."
        />

        <div className="grid gap-10 lg:grid-cols-[1fr_340px] lg:gap-14">
          <ol className="relative">
            <span className="absolute bottom-2 left-[7px] top-2 w-px bg-line dark:bg-dk-line" aria-hidden />
            {experience.map((e, i) => (
              <li key={e.company} className="relative pb-10 pl-9 last:pb-0">
                <span
                  className={`absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-[3px] ${
                    i === 0 ? 'border-brand bg-card dark:bg-[#101827]' : 'border-line bg-card dark:border-dk-line dark:bg-[#101827]'
                  }`}
                  aria-hidden
                />
                <Reveal>
                  <article className="group">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                      <h3 className="text-[20px] font-bold text-navy sm:text-[22px] dark:text-white">{e.company}</h3>
                      <p className="shrink-0 text-[14px] font-medium tabular-nums text-ink-muted dark:text-dk-muted">
                        <time>{e.start}</time> – <time>{e.end}</time>
                      </p>
                    </div>
                    <p className="mt-0.5 font-semibold text-brand dark:text-[#7AA2F7]">{e.role}</p>
                    <p className="muted mt-3">{e.summary}</p>
                    <ul className="mt-4 space-y-2">
                      {e.highlights.map((h) => (
                        <li key={h} className="flex gap-3 text-[15px] sm:text-base">
                          <span className="mt-[10px] h-1 w-1 shrink-0 rounded-full bg-navy/50 dark:bg-dk-muted" aria-hidden />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    {e.note && (
                      <p className="mt-4 flex gap-2 rounded-lg border border-line bg-page px-3 py-2.5 text-[13px] text-ink-muted dark:border-dk-line dark:bg-dk-bg dark:text-dk-muted">
                        <Info size={15} className="mt-0.5 shrink-0" aria-hidden />
                        {e.note}
                      </p>
                    )}
                    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Skills used">
                      {e.tags.map((t) => (
                        <li key={t} className="chip text-[12px]">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <Reveal>
              <Suspense fallback={<div className="card h-[330px]" aria-hidden />}>
                <ExperienceChart />
              </Suspense>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="card p-6" id="leadership">
                <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.1em] text-ink-muted dark:text-dk-muted">
                  <Trophy size={15} aria-hidden /> Leadership & achievements
                </p>
                <ul className="mt-4 space-y-4">
                  {leadership.map((l) => (
                    <li key={l.org}>
                      <p className="font-semibold text-navy dark:text-dk-text">{l.role}</p>
                      <p className="text-[14px] font-medium text-brand dark:text-[#7AA2F7]">{l.org}</p>
                      <p className="muted mt-1 text-[14px]">{l.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </aside>
        </div>
      </div>
    </section>
  );
}
