import { motion } from 'framer-motion';
import { ArrowRight, BadgeCheck, Briefcase, GraduationCap } from 'lucide-react';
import { site } from '../data/site';
import { SectionLink } from '../components/ui/SectionLink';

const ease = [0.22, 1, 0.36, 1] as const;

const infoCards = [
  { icon: BadgeCheck, title: 'Certified Scrum Product Owner', meta: 'Scrum Alliance', accent: 'text-accent' },
  { icon: GraduationCap, title: 'PGDM · Big Data Analytics & Marketing', meta: 'FORE School of Management', accent: 'text-brand dark:text-[#7AA2F7]' },
  { icon: Briefcase, title: '4 internships', meta: 'Product · Strategy · Marketing · BI', accent: 'text-navy-2 dark:text-dk-text' },
];

function Portrait() {
  if (site.portrait) {
    return (
      <img
        src={`${import.meta.env.BASE_URL}${site.portrait}`}
        alt="Portrait of Kritika Bhachawat Jain"
        className="h-full w-full object-cover"
        width={480}
        height={560}
      />
    );
  }
  return (
    <div className="panel-grid relative flex h-full w-full items-center justify-center" role="img" aria-label="KBJ monogram">
      <span className="font-display text-[88px] font-extrabold leading-none tracking-tighter text-white sm:text-[112px]">KBJ</span>
      <span className="absolute bottom-[30%] right-[22%] h-4 w-4 rounded-[4px] bg-accent sm:h-5 sm:w-5" aria-hidden />
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden />
      <div className="container-x relative grid items-center gap-12 pb-16 pt-10 md:pb-24 md:pt-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14 lg:pb-28 lg:pt-20">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            className="inline-flex items-start gap-2 rounded-2xl border border-line bg-card/80 px-3 py-1.5 text-[13px] font-medium leading-snug text-ink-muted backdrop-blur sm:items-center sm:rounded-full dark:border-dk-line dark:bg-dk-card/80 dark:text-dk-muted"
          >
            <span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent sm:mt-0" aria-hidden />
            <span>{site.identity.join(' | ')}</span>
          </motion.p>

          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05, ease }}
            className="mt-6 text-[38px] font-extrabold leading-[1.08] text-navy sm:text-[44px] lg:text-[58px] xl:text-[62px] dark:text-white"
          >
            Turning Data Into Decisions. <span className="text-brand dark:text-[#7AA2F7]">Ideas Into Products.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease }}
          >
            <p className="mt-6 font-display text-[20px] font-bold text-navy-2 sm:text-[22px] dark:text-dk-text">{site.name}</p>
            <p className="muted mt-3 max-w-xl text-[16px] sm:text-[17px]">{site.intro}</p>

            <div className="mt-6 flex flex-wrap items-center gap-2" aria-label="Career focus">
              <span className="mr-1 text-[13px] font-semibold uppercase tracking-[0.1em] text-ink-muted dark:text-dk-muted">Focus</span>
              {['Associate PM', 'Product Analyst', 'Business Analyst', 'AI Product'].map((r) => (
                <span key={r} className="chip bg-card dark:bg-dk-card">
                  {r}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <SectionLink id="projects" className="btn-primary group">
                Explore My Projects
                <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
              </SectionLink>
              <SectionLink id="case-studies" className="btn-secondary">
                Explore Case Studies
              </SectionLink>
            </div>
          </motion.div>
        </div>

        {/* Visual column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease }}
          className="relative mx-auto w-full max-w-[460px] lg:mr-0"
        >
          {/* geometric elements */}
          <div className="absolute -right-3 -top-3 h-24 w-24 rounded-xl border border-brand/25 sm:-right-5 sm:-top-5" aria-hidden />
          <div className="absolute -bottom-4 -left-4 h-28 w-28 rounded-full border border-navy/10 dark:border-white/10" aria-hidden />

          <div className="relative aspect-[6/7] overflow-hidden rounded-2xl bg-gradient-to-br from-navy to-navy-2 shadow-lift dark:from-[#0F1A2C] dark:to-[#1A2D4D]">
            <Portrait />
          </div>

          <div className="relative -mt-16 grid gap-2.5 px-3 sm:px-6 lg:-ml-14 lg:mr-10 lg:px-0">
            {infoCards.map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.35 + i * 0.1, ease }}
                className="card flex items-center gap-3 px-4 py-3 shadow-lift dark:shadow-none"
              >
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-page dark:bg-dk-bg ${c.accent}`}>
                  <c.icon size={18} aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="text-[14px] font-semibold leading-snug text-navy dark:text-dk-text">{c.title}</p>
                  <p className="muted text-[13px] leading-snug">{c.meta}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
