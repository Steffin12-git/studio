import type { CSSProperties } from 'react';
import { strengths } from '@/lib/data';
import { Section } from '../common/Section';
import { RoleVisual } from './RoleVisual';

export default function Strengths() {
  return (
    <Section
      id="expertise"
      title="Areas of expertise"
      intro="Data engineering at the core, with analytics, architecture and AI built on it."
    >
      <ul className="flex flex-col gap-5">
        {strengths.map((item, index) => (
          // On large screens the panels stack while you scroll, and every role name stays visible.
          <li
            key={item.role}
            style={{ '--index': index, '--count': strengths.length } as CSSProperties}
            className="role-panel overflow-hidden rounded-3xl border border-primary/25 has-[:focus-visible]:z-10"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 px-6 pt-6 lg:h-16 lg:flex-nowrap lg:items-center lg:px-10 lg:pt-0">
              <h3 className="text-2xl font-extrabold leading-tight tracking-tight [font-stretch:120%] lg:text-3xl">{item.role}</h3>
              <p className="text-base font-semibold text-primary lg:text-right">{item.promise}</p>
            </div>
            <div className="grid items-center gap-x-14 gap-y-8 px-6 pb-7 pt-5 lg:grid-cols-[1fr_1.1fr] lg:px-10 lg:pb-7 lg:pt-2">
              <div>
                <p className="mb-5 leading-relaxed text-muted-foreground">{item.definition}</p>
                <p className="text-[clamp(2.75rem,4.6vw,4rem)] font-extrabold leading-none tracking-[-0.045em] text-primary [font-stretch:125%]">
                  {item.value}
                </p>
                <p className="mt-2 text-base font-medium">{item.label}</p>
                <p className="mt-4 leading-relaxed text-foreground/85">{item.text}</p>
                <ul aria-label="Skills" className="mt-4 flex flex-wrap gap-1.5">
                  {item.keywords.map((keyword) => (
                    <li key={keyword} className="rounded-full bg-foreground/10 px-2.5 py-0.5 text-sm">
                      {keyword}
                    </li>
                  ))}
                </ul>
                <a href={item.href} className="text-link mt-3 inline-block py-1">
                  See the work<span className="sr-only"> as {item.role}</span>
                </a>
              </div>
              <div className="mx-auto w-full max-w-[30rem] max-lg:order-first">
                <RoleVisual role={item.role} />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
