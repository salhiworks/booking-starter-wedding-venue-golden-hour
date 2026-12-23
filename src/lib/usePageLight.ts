import { useEffect } from 'react';

/** The header strip takes the light of the part of the page it lies on: `data-page` on <html> names it (site.css). */
export function usePageLight(): void {
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) document.documentElement.dataset.page = (e.target as HTMLElement).dataset.hour ?? '';
      },
      { rootMargin: '-34px 0px -92% 0px' },
    );
    document.querySelectorAll('[data-hour]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
