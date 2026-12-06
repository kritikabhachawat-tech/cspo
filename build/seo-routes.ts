import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import type { Plugin } from 'vite';
import { projects } from '../src/data/projects.ts';
import { caseStudies } from '../src/data/caseStudies.ts';
import { site } from '../src/data/site.ts';

/**
 * After the production build:
 * 1. Writes a static copy of index.html for every route (with its own title,
 *    description and canonical URL) so deep links return HTTP 200 on GitHub Pages
 *    and search engines see route-specific metadata.
 * 2. Writes 404.html (SPA fallback for unknown paths).
 * 3. Generates sitemap.xml from the project and case-study data.
 */
export function seoRoutes(): Plugin {
  let outDir = 'dist';
  return {
    name: 'kbj-seo-routes',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir;
    },
    closeBundle() {
      const indexPath = join(outDir, 'index.html');
      const template = readFileSync(indexPath, 'utf8');
      const base = site.url; // ends with /

      const esc = (s: string) =>
        s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

      const render = (path: string, title: string, description: string) => {
        const url = base + path;
        return template
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
          .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${esc(description)}$2`)
          .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
          .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
          .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
          .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
          .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${esc(description)}$2`)
          .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${esc(description)}$2`);
      };

      const routes = [
        ...projects.map((p) => ({
          path: `projects/${p.slug}/`,
          title: `${p.title} | Kritika Bhachawat Jain`,
          description: p.summary,
        })),
        ...caseStudies.map((c) => ({
          path: `case-studies/${c.slug}/`,
          title: `${c.title} — Case Study | Kritika Bhachawat Jain`,
          description: c.summary,
        })),
      ];

      for (const r of routes) {
        const dir = join(outDir, r.path);
        mkdirSync(dir, { recursive: true });
        writeFileSync(join(dir, 'index.html'), render(r.path, r.title, r.description));
      }

      writeFileSync(join(outDir, '404.html'), template.replace('<meta name="robots" content="index, follow" />', '<meta name="robots" content="noindex" />'));

      const today = new Date().toISOString().slice(0, 10);
      const urls = ['', ...routes.map((r) => r.path)]
        .map((p) => `  <url>\n    <loc>${base}${p}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${p === '' ? '1.0' : '0.7'}</priority>\n  </url>`)
        .join('\n');
      writeFileSync(
        join(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      );
    },
  };
}
