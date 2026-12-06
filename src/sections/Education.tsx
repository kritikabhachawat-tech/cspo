import { Award, BadgeCheck, GraduationCap } from 'lucide-react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { certifications, education } from '../data/education';

export function Education() {
  return (
    <section id="education" aria-labelledby="edu-title" className="border-t border-line bg-card py-20 dark:border-dk-line dark:bg-[#101827] md:py-28">
      <div className="container-x">
        <SectionHeading id="edu-title" eyebrow="Education" title="Education" />
        <div className="grid gap-4 md:grid-cols-2 lg:gap-5">
          {education.map((e, i) => (
            <Reveal key={e.institution} delay={i * 0.06}>
              <article className="card h-full p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-light text-brand dark:bg-[#2563EB1F] dark:text-[#7AA2F7]">
                    <GraduationCap size={20} aria-hidden />
                  </span>
                  <span className="text-[14px] font-medium tabular-nums text-ink-muted dark:text-dk-muted">{e.period}</span>
                </div>
                <h3 className="mt-5 text-[22px] font-bold text-navy dark:text-white">{e.institution}</h3>
                <p className="muted text-[14px]">{e.place}</p>
                <p className="mt-3 font-semibold text-ink dark:text-dk-text">{e.degree}</p>
                <div className="mt-5 flex items-center gap-3 border-t border-line pt-4 dark:border-dk-line">
                  <span className="rounded-md bg-navy px-2.5 py-1 text-[13px] font-semibold text-white dark:bg-dk-bg">{e.score}</span>
                  <span className="muted text-[13px]">{e.status}</span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Certifications() {
  const featured = certifications.find((c) => c.featured);
  const rest = certifications.filter((c) => !c.featured);
  return (
    <section id="certifications" aria-labelledby="cert-title" className="border-t border-line py-20 dark:border-dk-line md:py-28">
      <div className="container-x">
        <SectionHeading id="cert-title" eyebrow="Certifications" title="Certifications" />
        <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr] lg:gap-5">
          {featured && (
            <Reveal>
              <article className="panel-grid relative h-full overflow-hidden rounded-card bg-navy p-7 text-white sm:p-8 dark:bg-[#132440]">
                <BadgeCheck size={30} className="text-accent" aria-hidden />
                <p className="mt-6 text-[13px] font-semibold uppercase tracking-[0.12em] text-white/60">Featured certification</p>
                <h3 className="mt-2 text-[24px] font-extrabold leading-tight sm:text-[28px]">{featured.name}</h3>
                <p className="mt-2 text-white/70">{featured.issuer}</p>
                <span className="absolute -bottom-10 -right-10 h-36 w-36 rounded-full border border-white/10" aria-hidden />
              </article>
            </Reveal>
          )}
          <Reveal delay={0.06}>
            <ul className="card h-full divide-y divide-line dark:divide-dk-line">
              {rest.map((c) => (
                <li key={c.name} className="flex items-center gap-4 px-6 py-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-page text-navy dark:bg-dk-bg dark:text-dk-text">
                    <Award size={18} aria-hidden />
                  </span>
                  <div>
                    <p className="font-semibold text-navy dark:text-dk-text">{c.name}</p>
                    {c.issuer && <p className="muted text-[14px]">{c.issuer}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
