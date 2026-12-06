import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { StatusBadge, statusDescriptions } from '../components/ui/StatusBadge';
import { projects } from '../data/projects';
import type { ProjectStatus } from '../data/types';

const statuses: ProjectStatus[] = ['Completed', 'In Progress', 'Conceptual'];

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="border-t border-line bg-card py-20 dark:border-dk-line dark:bg-[#101827] md:py-28">
      <div className="container-x">
        <SectionHeading
          id="projects-title"
          eyebrow="Featured projects"
          title="Projects"
          intro="Eight projects across product analytics, product management, marketing analytics and AI — each built on public or synthetic data with the source identified."
        />

        <Reveal className="mb-8 grid gap-3 rounded-card border border-line bg-page p-4 sm:grid-cols-3 dark:border-dk-line dark:bg-dk-bg">
          {statuses.map((s) => (
            <div key={s} className="flex items-start gap-3">
              <StatusBadge status={s} />
              <p className="muted text-[13px] leading-snug">{statusDescriptions[s]}</p>
            </div>
          ))}
        </Reveal>

        <div className="grid gap-4 md:grid-cols-2 lg:gap-5">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.06}>
              <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.2 }} className="h-full">
                <Link
                  to={`/projects/${p.slug}/`}
                  className="card group flex h-full flex-col p-6 transition-[box-shadow,border-color] duration-300 hover:border-brand/40 hover:shadow-lift sm:p-7 dark:hover:border-brand/50"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-display text-[15px] font-extrabold tabular-nums text-ink-muted/70 dark:text-dk-muted">{p.number}</span>
                    <StatusBadge status={p.status} />
                  </div>
                  <p className="mt-5 text-[13px] font-semibold uppercase tracking-[0.08em] text-brand dark:text-[#7AA2F7]">{p.category}</p>
                  <h3 className="mt-1.5 flex items-start justify-between gap-3 text-[22px] font-bold leading-tight text-navy sm:text-[24px] dark:text-white">
                    {p.title}
                    <ArrowUpRight
                      size={20}
                      className="mt-1 shrink-0 text-ink-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand dark:text-dk-muted"
                      aria-hidden
                    />
                  </h3>
                  <p className="muted mt-3 flex-1 text-[15px]">{p.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-line pt-4 dark:border-dk-line">
                    {p.tools.map((t) => (
                      <span key={t} className="chip text-[12px]">
                        {t}
                      </span>
                    ))}
                  </div>
                </Link>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
