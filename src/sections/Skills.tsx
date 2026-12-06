import { Brain, ChartColumn, ClipboardList, Compass, PenTool, type LucideIcon } from 'lucide-react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { skillGroups, type SkillIcon } from '../data/skills';

const icons: Record<SkillIcon, LucideIcon> = {
  product: ClipboardList,
  data: ChartColumn,
  strategy: Compass,
  ai: Brain,
  design: PenTool,
};

const spans = ['lg:col-span-2', '', '', '', ''];

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="border-t border-line py-20 dark:border-dk-line md:py-28">
      <div className="container-x">
        <SectionHeading
          id="skills-title"
          eyebrow="Skills"
          title="Toolkit"
          intro="Grouped by how they are applied across internships, projects and case studies."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {skillGroups.map((g, i) => {
            const Icon = icons[g.icon];
            return (
              <Reveal key={g.title} delay={i * 0.05} className={spans[i]}>
                <article className="card h-full p-6 transition-shadow duration-300 hover:shadow-lift">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy text-white dark:bg-brand/20 dark:text-[#7AA2F7]">
                      <Icon size={19} aria-hidden />
                    </span>
                    <div>
                      <h3 className="text-[18px] font-bold text-navy dark:text-white">{g.title}</h3>
                      <p className="muted text-[13px]">{g.blurb}</p>
                    </div>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <li key={s} className="chip">
                        {s}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
