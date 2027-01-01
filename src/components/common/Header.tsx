'use client';

import { useEffect, useState } from 'react';
import { navLinks } from '@/lib/data';
import { cn } from '@/lib/utils';

export default function Header() {
  const [active, setActive] = useState('');

  // The section that crosses the upper middle of the screen is the active one.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const href = `#${entry.target.id}`;
          setActive((current) => (entry.isIntersecting ? href : current === href ? '' : current));
        }
      },
      { rootMargin: '-40% 0px -59% 0px' }
    );
    for (const link of navLinks) {
      const section = document.querySelector(link.href);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <header className="header-fade fixed inset-x-0 top-0 z-40">
      <div aria-hidden="true" className="read-progress" />
      <div className="page flex items-center justify-between gap-4 py-3 md:py-4">
        <a href="#home" className="text-lg font-extrabold tracking-tight [font-stretch:125%]" aria-label="Steffin Thomas, back to top">
          <span className="sm:hidden">ST</span>
          <span className="hidden sm:inline">Steffin Thomas</span>
        </a>
        {/* Six links do not fit on a phone. Expertise is the next section there, so its link is hidden. */}
        <nav aria-label="Main" className="-mr-2 flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              aria-current={active === link.href ? 'true' : undefined}
              className={cn(
                'rounded-full px-2.5 py-2 text-sm font-medium transition-colors hover:text-primary max-sm:first:hidden sm:px-4 sm:text-[0.95rem]',
                active === link.href ? 'text-primary' : 'text-foreground/80'
              )}
            >
              {link.name}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
