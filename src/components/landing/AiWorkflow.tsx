import { aiWorkflow } from '@/lib/data';
import { Section } from '../common/Section';
import { FlowDiagram } from './FlowDiagram';

const PULL_REQUESTS = 'https://github.com/Steffin12-git/studio/pulls?q=is%3Apr+is%3Amerged';

export default function AiWorkflow() {
  return (
    <Section
      id="ai"
      title="Fast with AI, careful with quality"
      intro="Well versed in modern AI platforms, including Claude Code, Amazon Bedrock, MCP and LangGraph. These tools shorten the path from idea to working software, and every result still has to pass the same engineering checks."
    >
      <div className="grid gap-x-16 gap-y-12 lg:grid-cols-2 xl:gap-x-24">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="data-panel rounded-3xl border border-primary/25 p-3 sm:p-6">
            <FlowDiagram diagram={aiWorkflow.diagram} />
          </div>
          <p className="mt-6 leading-relaxed text-muted-foreground">
            This website follows the same process: AI-assisted development, pull requests and automated checks.{' '}
            <a href={PULL_REQUESTS} target="_blank" rel="noopener noreferrer" className="text-link">
              View the pull requests
            </a>
          </p>
        </div>
        <ol className="space-y-9">
          {aiWorkflow.steps.map((step) => (
            <li key={step.title} className="reveal">
              <h3 className="text-xl font-bold">{step.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-foreground/85">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
