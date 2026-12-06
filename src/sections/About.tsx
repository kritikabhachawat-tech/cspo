import { Database, FileText, Target, Users } from 'lucide-react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { site } from '../data/site';

const principles = [
  { icon: Users, title: 'Start from the user problem', text: 'Journey maps, interviews and reviews before feature ideas.' },
  { icon: Database, title: 'Quantify before deciding', text: 'Size the opportunity and find where the funnel actually breaks.' },
  { icon: FileText, title: 'Write it down', text: 'PRDs, user stories and acceptance criteria that teams can build from.' },
  { icon: Target, title: 'Define success upfront', text: 'Agree the KPI and the guardrails before anything ships.' },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-line py-20 dark:border-dk-line md:py-28">
      <div className="container-x">
        <SectionHeading id="about-title" eyebrow="About" title="An engineer’s grounding, a product manager’s lens." />

        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <Reveal className="space-y-5 text-[16px] leading-[1.75] text-ink sm:text-[17px] dark:text-dk-text">
            <p>
              I studied <strong className="font-semibold text-navy dark:text-white">Computer Science at M.B.M. University, Jodhpur</strong>,
              where I learned to think in systems — data models, logic and the constraints that shape what software can do. I am now
              pursuing a <strong className="font-semibold text-navy dark:text-white">PGDM in Big Data Analytics and Marketing at FORE School of Management, New Delhi</strong>,
              to connect that technical base with business strategy and customer understanding.
            </p>
            <p className="muted">
              My internships have approached products from four angles: mapping client onboarding journeys and writing PRDs in{' '}
              <span className="text-ink dark:text-dk-text">product management</span>, sizing markets and building go-to-market plans in{' '}
              <span className="text-ink dark:text-dk-text">growth and strategy</span>, running customer research and a campaign test in{' '}
              <span className="text-ink dark:text-dk-text">marketing</span>, and building Power BI dashboards in{' '}
              <span className="text-ink dark:text-dk-text">business intelligence</span>.
            </p>
            <p className="muted">
              I am most interested in where data, AI and product decisions meet: understanding what users need, judging whether AI is the
              right tool for a problem, and deciding how success will be measured before anything is built. I am a Certified Scrum Product
              Owner.
            </p>

            <div className="pt-3">
              <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-ink-muted dark:text-dk-muted">Roles I am pursuing</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {site.targetRoles.map((r) => (
                  <li key={r} className="chip bg-card dark:bg-dk-card">
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="card p-6 sm:p-7">
              <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-ink-muted dark:text-dk-muted">How I work</p>
              <ul className="mt-5 divide-y divide-line dark:divide-dk-line">
                {principles.map((p) => (
                  <li key={p.title} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-light text-brand dark:bg-[#2563EB1F] dark:text-[#7AA2F7]">
                      <p.icon size={18} aria-hidden />
                    </span>
                    <div>
                      <p className="font-semibold text-navy dark:text-dk-text">{p.title}</p>
                      <p className="muted mt-0.5 text-[15px]">{p.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
