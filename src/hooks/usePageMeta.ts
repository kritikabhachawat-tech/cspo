import { useEffect } from 'react';
import { site } from '../data/site';

/** Keeps document title, description and canonical URL in sync with the current route. */
export function usePageMeta(title: string, description: string, path: string) {
  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', site.url + path);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', site.url + path);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
  }, [title, description, path]);
}
