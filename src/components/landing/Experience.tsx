import { experienceData } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Section } from '../common/Section';
import { WorkStory } from './WorkStory';

function Highlights({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ul className={cn('mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2', items.length > 2 && 'lg:grid-cols-3')}>
      {items.map((item) => (
        <li key={item.title} className="reveal border-t border-primary/40 pt-4">
          <strong className="text-lg font-bold [font-stretch:112%]">{item.title}</strong>
          <p className="mt-2 leading-relaxed text-foreground/85">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}

function Job({ job }: { job: (typeof experienceData)[number] }) {
  return (
    <div>
      <div className="reveal grid gap-x-16 gap-y-5 md:grid-cols-[1fr_1.6fr] md:items-end">
        <div>
          <h3 className="text-3xl font-extrabold tracking-tight [font-stretch:120%] md:text-4xl">{job.company}</h3>
          <p className="mt-3 text-base font-semibold text-primary">{job.role}</p>
          {job.duration && <p className="text-muted-foreground">{job.duration}</p>}
        </div>
        <p className="text-lg leading-relaxed md:text-xl md:leading-relaxed">{job.description}</p>
      </div>
      <Highlights items={job.highlights} />
    </div>
  );
}

export default function Experience() {
  const [current, ...earlier] = experienceData;

  return (
    <Section id="work" title="Professional experience">
      <Job job={current} />

      <div className="mt-14 lg:mt-16">
        <WorkStory chapters={current.work} />
      </div>

      {current.teamWork && (
        <div className="reveal mt-10 rounded-2xl border border-accent/40 bg-card/70 p-6 md:p-10">
          <h3 className="text-xl font-bold md:text-2xl">{current.teamWork.title}</h3>
          <p className="mt-4 max-w-3xl text-base leading-relaxed">{current.teamWork.text}</p>
        </div>
      )}

      {earlier.map((job) => (
        <div key={job.company} className="mt-20 md:mt-28">
          <Job job={job} />
        </div>
      ))}
    </Section>
  );
}
