import Image from 'next/image';
import { projectsData, type Project } from '@/lib/data';
import { Section } from '../common/Section';
import { FlowDiagram } from './FlowDiagram';
import { ProjectDetails } from './ProjectDetails';

export default function Projects() {
  const projects: Project[] = projectsData;

  return (
    <Section
      id="projects"
      title="Data engineering and analytics projects"
      intro="Personal projects in data engineering, analytics and machine learning. They use public or sample data, and all code is open."
    >
      <div className="grid gap-x-8 gap-y-16 md:grid-cols-2 lg:gap-x-12">
        {projects.slice(0, 6).map((project) => (
          <article key={project.title} className="reveal group relative md:even:mt-24">
            <div className="relative aspect-[16/10] overflow-hidden data-panel rounded-3xl border border-primary/25 transition-colors duration-300 group-hover:border-primary/70">
              {project.diagram && <FlowDiagram diagram={project.diagram} />}
              {project.thumbnail && (
                <div className="absolute inset-x-[7%] bottom-0 top-[11%] overflow-hidden rounded-t-xl shadow-2xl shadow-black/60 transition-transform duration-700 ease-out group-hover:-translate-y-2">
                  <Image
                    src={project.thumbnail}
                    alt={`${project.title} dashboard or chart`}
                    fill
                    sizes="(min-width: 768px) 45vw, 90vw"
                    className="object-cover object-top"
                  />
                </div>
              )}
            </div>
            <h3 className="mt-6 text-xl font-bold leading-tight">{project.title}</h3>
            <p className="mt-2 font-semibold text-primary">{project.metric}</p>
            <p className="mt-2 leading-relaxed text-foreground/85">{project.summary}</p>
            <p className="mt-3 text-sm text-muted-foreground">{project.tags.join(', ')}</p>
            <div className="mt-4 flex gap-6">
              <ProjectDetails project={project} />
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-link relative py-1">
                Code<span className="sr-only"> for {project.title}</span>
              </a>
            </div>
          </article>
        ))}
      </div>
      <ul className="mt-20 md:mt-32">
        {projects.slice(6).map((project) => (
          <li key={project.title} className="relative grid gap-x-10 gap-y-2 border-t py-6 md:grid-cols-[1fr_1.2fr_auto] md:items-baseline">
            <h3 className="text-base font-bold">{project.title}</h3>
            <div>
              <p className="font-semibold text-primary">{project.metric}</p>
              <p className="mt-1 text-foreground/85">{project.summary}</p>
            </div>
            <div className="flex gap-6">
              <ProjectDetails project={project} />
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-link relative py-1">
                Code<span className="sr-only"> for {project.title}</span>
              </a>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
