import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { navItems, site } from '../../data/site';
import { useTheme } from '../../hooks/useTheme';
import { useActiveSection } from '../../hooks/useActiveSection';
import { SectionLink } from '../ui/SectionLink';

const ids = navItems.map((n) => n.id);

function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const dark = theme === 'dark';
  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line text-navy transition-colors hover:bg-page dark:border-dk-line dark:text-dk-text dark:hover:bg-dk-bg"
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={dark ? 'Light theme' : 'Dark theme'}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ opacity: 0, rotate: -45 }}
          animate={{ opacity: 1, rotate: 0 }}
          exit={{ opacity: 0, rotate: 45 }}
          transition={{ duration: 0.18 }}
          className="inline-flex"
        >
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

function ResumeButton({ full = false }: { full?: boolean }) {
  if (!site.resume) return null;
  return (
    <a
      href={`${import.meta.env.BASE_URL}${site.resume}`}
      download
      className={`btn-primary !min-h-[44px] !px-4 text-sm ${full ? 'w-full' : ''}`}
    >
      <Download size={16} aria-hidden /> Resume
    </a>
  );
}

export function Header() {
  const { pathname } = useLocation();
  const onHome = pathname === '/' || pathname === '';
  const active = useActiveSection(ids, onHome);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const currentId = onHome ? active : pathname.startsWith('/projects') ? 'projects' : pathname.startsWith('/case-studies') ? 'case-studies' : '';

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open
          ? 'border-line bg-page/85 backdrop-blur-md dark:border-dk-line dark:bg-dk-bg/85'
          : 'border-transparent bg-page/0 dark:bg-dk-bg/0'
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded focus:bg-card focus:px-3 focus:py-2">
        Skip to content
      </a>
      <div className="container-x flex h-16 items-center justify-between gap-4 md:h-[72px]">
        <SectionLink id="home" className="group flex min-h-[44px] items-center gap-2" ariaCurrent={false}>
          <span className="font-display text-xl font-extrabold tracking-tight text-navy dark:text-dk-text">KBJ</span>
          <span className="h-2 w-2 rounded-sm bg-accent transition-transform duration-300 group-hover:rotate-45" aria-hidden />
          <span className="sr-only">Kritika Bhachawat Jain — Home</span>
        </SectionLink>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {navItems.map((item) => {
              const isActive = currentId === item.id;
              return (
                <li key={item.id}>
                  <SectionLink
                    id={item.id}
                    ariaCurrent={isActive}
                    className={`relative rounded-md px-2.5 py-2 text-[14px] font-medium transition-colors xl:px-3 ${
                      isActive ? 'text-navy dark:text-white' : 'text-ink-muted hover:text-navy dark:text-dk-muted dark:hover:text-white'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-2.5 -bottom-0.5 h-0.5 rounded-full bg-brand xl:inset-x-3"
                        transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                      />
                    )}
                  </SectionLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden lg:block">
            <ResumeButton />
          </div>
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line text-navy lg:hidden dark:border-dk-line dark:text-dk-text"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line bg-page lg:hidden dark:border-dk-line dark:bg-dk-bg"
          >
            <nav aria-label="Mobile" className="container-x max-h-[calc(100dvh-4rem)] overflow-y-auto py-4">
              <ul className="grid gap-1">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <SectionLink
                      id={item.id}
                      onClick={() => setOpen(false)}
                      ariaCurrent={currentId === item.id}
                      className={`flex min-h-[48px] items-center justify-between rounded-lg px-3 text-[16px] font-medium ${
                        currentId === item.id
                          ? 'bg-card text-navy shadow-card dark:bg-dk-card dark:text-white'
                          : 'text-ink hover:bg-card dark:text-dk-text dark:hover:bg-dk-card'
                      }`}
                    >
                      {item.label}
                      {currentId === item.id && <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden />}
                    </SectionLink>
                  </li>
                ))}
              </ul>
              {site.resume && (
                <div className="mt-4 border-t border-line pt-4 dark:border-dk-line">
                  <ResumeButton full />
                </div>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
