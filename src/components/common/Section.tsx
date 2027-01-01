import type { ReactNode } from 'react';

type SectionProps = {
  id: string;
  title: string;
  intro?: string;
  backdrop?: ReactNode;
  children: ReactNode;
};

export function Section({ id, title, intro, backdrop, children }: SectionProps) {
  return (
    <section id={id} className="section-glow relative">
      {backdrop}
      <div className="page relative py-20 md:py-24">
        <div className="reveal">
          <h2 className="section-title">{title}</h2>
          {intro && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{intro}</p>}
        </div>
        <div className="mt-10 md:mt-12">{children}</div>
      </div>
    </section>
  );
}
