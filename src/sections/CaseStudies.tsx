import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { caseStudies } from '../data/caseStudies';

export const caseStages = ['Problem', 'Research', 'Analysis', 'Solution', 'Measurement', 'Learning'] as const;

export function CaseStudies() {
  return (
    <section id="case-studies" aria-labelledby="cs-title" className="border-t border-line py-20 dark:border-dk-line md:py-28">
      <div className="container-x">
        <SectionHeading
          id="cs-title"
          eyebrow="Case studies"
          title="How I approach product problems"
          intro="Independent case studies built from public information. Each follows the same structure, so the reasoning is easy to follow and compare."
        />

        <Reveal className="mb-8 flex flex-wrap items-center gap-x-2 gap-y-2 text-[13px] font-medium" aria-label="Case study structure">
          {caseStages.map((s, i) => (
            <span key={s} className="flex items-center gap-2">
              <span className="rounded-md bg-navy px-2.5 py-1 text-white dark:bg-dk-card dark:text-dk-text">{s}</span>
              {i < caseStages.length - 1 && <ArrowRight size={14} className="text-ink-muted dark:text-dk-muted" aria-hidden />}
            </span>
          ))}
        </Reveal>

        <ul className="card divide-y divide-line overflow-hidden dark:divide-dk-line">
          {caseStudies.map((c, i) => (
            <li key={c.slug}>
              <Reveal delay={i * 0.04}>
                <Link
                  to={`/case-studies/${c.slug}/`}
                  className="group grid gap-3 p-6 transition-colors hover:bg-page sm:p-7 md:grid-cols-[56px_1fr_auto] md:items-center md:gap-6 dark:hover:bg-dk-bg"
                >
                  <span className="font-display text-[15px] font-extrabold tabular-nums text-ink-muted/70 dark:text-dk-muted">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-[20px] font-bold leading-snug text-navy sm:text-[22px] dark:text-white">{c.title}</h3>
                    <p className="muted mt-1.5 text-[15px]">{c.summary}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {c.tags.map((t) => (
                        <span key={t} className="chip text-[12px]">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-brand dark:text-[#7AA2F7]">
                    Read case study
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
