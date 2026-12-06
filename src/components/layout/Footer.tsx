import { footerNav, site } from '../../data/site';
import { SectionLink } from '../ui/SectionLink';

export function Footer() {
  return (
    <footer className="bg-navy text-white dark:border-t dark:border-dk-line dark:bg-[#0A101B]">
      <div className="container-x flex flex-col gap-8 py-12 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-display text-2xl font-extrabold tracking-tight">KBJ</span>
            <span className="h-2 w-2 rounded-sm bg-accent" aria-hidden />
          </div>
          <p className="mt-3 text-[15px] text-white/70">{site.footerTagline}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-1 gap-y-2 text-[14px]">
            {footerNav.map((item, i) => (
              <li key={item.id} className="flex items-center">
                {i > 0 && <span className="mr-1 text-white/25" aria-hidden>|</span>}
                <SectionLink id={item.id} className="rounded px-1.5 py-1 text-white/75 transition-colors hover:text-white">
                  {item.label}
                </SectionLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x py-5 text-[13px] text-white/55">© 2026 {site.name}.</div>
      </div>
    </footer>
  );
}
