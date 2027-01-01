'use client';

import { ChevronDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { WorkChapter } from '@/lib/data';
import { cn } from '@/lib/utils';
import { FlowDiagram } from './FlowDiagram';

const slug = (title: string) => `work-${title.toLowerCase().replace(/\s+/g, '-')}`;

function Details({ chapter }: { chapter: WorkChapter }) {
  return (
    <div className="grid gap-x-14 gap-y-6 pb-6 pt-1 lg:grid-cols-[1fr_1.35fr]">
      <div>
        <p className="mb-4 font-semibold md:hidden">{chapter.role}</p>
        <div className="data-panel rounded-2xl border border-primary/25 p-3 sm:p-5">
          <FlowDiagram diagram={chapter.diagram} />
        </div>
        <dl className="mt-6 grid grid-cols-3 gap-x-5">
          {chapter.metrics.map((metric) => (
            <div key={metric.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-sm leading-snug text-muted-foreground">{metric.label}</dt>
              <dd className="text-xl font-extrabold tracking-tight text-primary [font-stretch:120%] md:text-2xl">{metric.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div>
        <p className="leading-relaxed">{chapter.summary}</p>
        <dl className="mt-5 space-y-4">
          {chapter.results.map((item) => (
            <div key={item.title}>
              <dt className="font-semibold leading-snug">{item.title}</dt>
              <dd className="mt-1 leading-relaxed text-foreground/85">{item.text}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 border-l-2 border-primary pl-4 leading-relaxed">
          <strong className="font-semibold text-primary">Design principle: </strong>
          {chapter.decision}
        </p>
        <ul aria-label="Tools" className="mt-5 flex flex-wrap gap-1.5">
          {chapter.tools.map((tool) => (
            <li key={tool} className="rounded-full bg-secondary px-2.5 py-0.5 text-sm">
              {tool}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

type Step = { from: number; start: number; end: number };

// A list of work areas that stays in view while the page scrolls. Scrolling closes
// one area and opens the next. The section has a fixed height, so nothing on the
// page jumps. If an area is taller than the screen, the list moves up as you read.
export function WorkStory({ chapters }: { chapters: WorkChapter[] }) {
  const [active, setActive] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const goTo = useRef<(index: number, behavior?: ScrollBehavior) => void>(() => {});

  useEffect(() => {
    const trackEl = track.current!;
    const viewEl = view.current!;
    const listEl = list.current!;
    const items = Array.from(listEl.children) as HTMLElement[];
    let steps: Step[] = [];
    let pause = 0;
    let current = 0;
    let frame = 0;

    const distance = () => parseFloat(getComputedStyle(viewEl).top) - trackEl.getBoundingClientRect().top;

    const update = () => {
      frame = 0;
      const scrolled = distance();
      let index = steps.findLastIndex((step) => step.from <= scrolled);
      if (index < 0) index = 0;
      const { from, start, end } = steps[index];
      const shift = Math.min(end, Math.max(start, start + scrolled - from - pause / 3));
      if (index !== current) {
        current = index;
        // Glide to the next area, then follow the scroll exactly.
        listEl.style.transition = 'transform 400ms ease-out';
        setActive(index);
      }
      listEl.style.transform = `translateY(${-shift}px)`;
    };

    const measure = () => {
      const height = viewEl.clientHeight;
      const heads = items.map((item) => (item.firstElementChild as HTMLElement).offsetHeight + 1);
      const bodies = items.map((item) => (item.lastElementChild as HTMLElement).firstElementChild!.scrollHeight);
      pause = height * 0.45;
      let from = 0;
      let top = 0;
      steps = items.map((_, index) => {
        // Show the whole area and the next title. Move the list only as far as needed.
        const end = Math.max(0, top + heads[index] + bodies[index] + (heads[index + 1] ?? 0) - height);
        const start = Math.min(end, Math.max(0, top - (heads[index - 1] ?? 0)));
        const step = { from, start, end };
        from += pause + end - start;
        top += heads[index];
        return step;
      });
      trackEl.style.height = `${height + from}px`;
      update();
    };

    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    const settle = (event: TransitionEvent) => {
      if (event.target === listEl) listEl.style.transition = '';
    };

    goTo.current = (index, behavior) => {
      window.scrollTo({ top: window.scrollY - distance() + steps[index].from + 2, behavior });
    };

    // Links from the role panels open the matching work area.
    const show = (hash: string, behavior?: ScrollBehavior) => {
      const index = chapters.findIndex((chapter) => `#${slug(chapter.title)}` === hash);
      if (index >= 0) goTo.current(index, behavior);
      return index >= 0;
    };
    const click = (event: MouseEvent) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      const hash = (event.target as Element).closest?.('a[href^="#work-"]')?.getAttribute('href');
      if (hash && show(hash)) {
        event.preventDefault();
        history.pushState(null, '', hash);
      }
    };
    const change = () => show(window.location.hash, 'instant');

    measure();
    change();
    const resize = new ResizeObserver(measure);
    resize.observe(viewEl);
    items.forEach((item) => resize.observe(item.lastElementChild!.firstElementChild!));
    listEl.addEventListener('transitionend', settle);
    window.addEventListener('scroll', schedule, { passive: true });
    document.addEventListener('click', click);
    window.addEventListener('hashchange', change);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      listEl.removeEventListener('transitionend', settle);
      window.removeEventListener('scroll', schedule);
      document.removeEventListener('click', click);
      window.removeEventListener('hashchange', change);
    };
  }, [chapters]);

  return (
    <div>
      <h3 className="text-2xl font-extrabold tracking-tight [font-stretch:120%] md:text-3xl">Key work</h3>
      <p className="mt-2 text-muted-foreground">Scroll to read each area, or select one to go to it.</p>
      <div ref={track} className="mt-6">
        <div ref={view} className="sticky top-20 h-[calc(100svh-6rem)] overflow-clip">
          <ul ref={list} className="border-b">
            {chapters.map((chapter, index) => {
              const id = slug(chapter.title);
              const isOpen = active === index;
              return (
                <li key={id} id={id} className="border-t">
                  <h4>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`${id}-details`}
                      onClick={() => goTo.current(index)}
                      onFocus={(event) => {
                        // Keep the focused title in view for keyboard users.
                        if (!isOpen && event.currentTarget.matches(':focus-visible')) goTo.current(index, 'instant');
                      }}
                      className="group flex w-full items-center gap-4 py-3 text-left"
                    >
                      <span className="grid flex-1 gap-x-10 md:grid-cols-[1fr_1.4fr] md:items-baseline">
                        <span className={cn('text-lg font-bold transition-colors group-hover:text-primary', isOpen && 'text-primary')}>{chapter.title}</span>
                        <span className="hidden text-foreground/80 md:block">{chapter.role}</span>
                      </span>
                      <ChevronDown aria-hidden="true" className={cn('h-5 w-5 shrink-0 text-primary transition-transform duration-300', isOpen && 'rotate-180')} />
                    </button>
                  </h4>
                  <div
                    id={`${id}-details`}
                    className={cn(
                      'grid transition-[grid-template-rows,opacity,visibility] duration-[400ms] ease-out motion-reduce:transition-none',
                      isOpen ? 'grid-rows-[1fr]' : 'invisible grid-rows-[0fr] opacity-0'
                    )}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <Details chapter={chapter} />
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
