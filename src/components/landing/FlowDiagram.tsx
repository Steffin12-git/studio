import type { Diagram } from '@/lib/data';
import { cn } from '@/lib/utils';

const WIDTH = 640;
const HEIGHT = 400;

export function FlowDiagram({ diagram }: { diagram: Diagram }) {
  const at = (id: string) => {
    const node = diagram.nodes.find((item) => item.id === id)!;
    return { x: (node.x / 100) * WIDTH, y: (node.y / 100) * HEIGHT };
  };

  return (
    <div aria-hidden="true" className="relative w-full" style={{ aspectRatio: `${WIDTH} / ${HEIGHT}` }}>
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="absolute inset-0 h-full w-full" fill="none">
        {diagram.edges.map((edge, index) => {
          const from = at(edge.from);
          const to = at(edge.to);
          const middle = (from.x + to.x) / 2;
          const path = `M${from.x} ${from.y} C${middle} ${from.y} ${middle} ${to.y} ${to.x} ${to.y}`;
          return (
            <g key={`${edge.from}-${edge.to}`} className={edge.bad ? 'stroke-accent' : 'stroke-primary'}>
              <path d={path} strokeWidth={2} strokeOpacity={0.35} strokeDasharray={edge.bad ? '6 7' : undefined} />
              {(edge.bad ? [0] : [0, 1, 2]).map((dot) => (
                <path
                  key={dot}
                  d={path}
                  pathLength={100}
                  className="flow-dot"
                  strokeWidth={8}
                  strokeLinecap="round"
                  style={{ animationDelay: `${-(dot * 1.07 + index * 0.4)}s` }}
                />
              ))}
            </g>
          );
        })}
      </svg>
      {diagram.nodes.map((node) => (
        <span
          key={node.id}
          className={cn(
            'absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg border bg-background px-2.5 py-2 text-xs font-semibold sm:px-3.5 sm:py-2.5 sm:text-sm lg:px-2.5 lg:text-xs xl:px-4 xl:py-3 xl:text-sm',
            node.bad ? 'border-accent/70 text-accent' : 'border-primary/50'
          )}
          style={{ left: `${node.x}%`, top: `${node.y}%` }}
        >
          {node.label}
        </span>
      ))}
    </div>
  );
}
