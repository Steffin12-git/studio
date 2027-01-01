import type { ReactNode } from 'react';

// One decorative picture per role. They show an idea, not real data or a real system.
const LANES = [0, 1, 2, 3, 4];

function FlowLine({ d, className, delay, dots = 2 }: { d: string; className: string; delay: number; dots?: number }) {
  return (
    <g className={className} fill="none">
      <path d={d} strokeWidth={1.5} strokeOpacity={0.35} />
      {Array.from({ length: dots }, (_, dot) => (
        <path
          key={dot}
          d={d}
          pathLength={100}
          className="flow-dot"
          strokeWidth={6}
          strokeLinecap="round"
          style={{ animationDelay: `${-(delay + dot * 1.6)}s` }}
        />
      ))}
    </g>
  );
}

// Tangled streams pass one gate and leave as ordered lanes.
function Streams() {
  const starts = [150, 40, 275, 95, 215];
  return (
    <>
      {LANES.map((lane) => {
        const y = 60 + lane * 50;
        return (
          <g key={lane}>
            <FlowLine className="stroke-accent" delay={lane * 0.7} d={`M0 ${starts[lane]} C90 ${starts[lane]} 130 ${300 - starts[lane]} 250 ${y}`} />
            <FlowLine className="stroke-primary" delay={lane * 0.4} dots={3} d={`M262 ${y} H560`} />
          </g>
        );
      })}
      <rect x={248} y={30} width={14} height={260} rx={7} className="fill-background stroke-primary" strokeWidth={2} />
      {LANES.map((lane) => (
        <circle key={lane} cx={255} cy={60 + lane * 50} r={3} className="fill-primary" />
      ))}
    </>
  );
}

// Bars move like a live dashboard, with one clear trend above them.
function Dashboard() {
  const bars = [74, 96, 84, 122, 110, 146, 138, 178, 196];
  const points = bars.map((height, index) => `${52 + index * 57} ${252 - height}`);
  return (
    <>
      {[70, 130, 190, 250].map((y) => (
        <path key={y} d={`M24 ${y} H536`} className="stroke-border" />
      ))}
      <path d="M24 290 H536" className="stroke-input" />
      {bars.map((height, index) => (
        <rect
          key={index}
          x={36 + index * 57}
          y={290 - height}
          width={32}
          height={height}
          rx={5}
          className={`bar ${index === bars.length - 1 ? 'fill-primary' : 'fill-accent/40'}`}
          style={{ animationDelay: `${-index * 0.45}s` }}
        />
      ))}
      <path d={`M${points.join(' L')}`} fill="none" strokeWidth={3} strokeLinejoin="round" className="stroke-foreground" />
      <circle cx={508} cy={56} r={14} className="pulse fill-primary/40" />
      <circle cx={508} cy={56} r={6} className="fill-foreground" />
    </>
  );
}

// A platform in layers: each one rests on the layer below.
function Layers() {
  const layers = [
    { y: 236, color: 'fill-accent/20 stroke-accent' },
    { y: 176, color: 'fill-accent/10 stroke-accent/70' },
    { y: 116, color: 'fill-primary/10 stroke-primary/70' },
    { y: 56, color: 'fill-primary/25 stroke-primary' },
  ];
  return (
    <>
      {layers.map((layer, index) => (
        <g key={layer.y} className="float" style={{ animationDelay: `${-index * 0.9}s` }}>
          <path
            d={`M280 ${layer.y - 42} L470 ${layer.y + 14} L280 ${layer.y + 70} L90 ${layer.y + 14} Z`}
            strokeWidth={1.5}
            strokeLinejoin="round"
            className={layer.color}
          />
          {[-1, 0, 1].map((step) => (
            <path
              key={step}
              d={`M${280 + step * 76 - 30} ${layer.y + 14 + step * 22} l30 -9 l30 9 l-30 9 Z`}
              className={layer.color}
            />
          ))}
        </g>
      ))}
      {[90, 280, 470].map((x, index) => (
        <FlowLine key={x} className="stroke-primary" delay={index} d={`M${x} ${index === 1 ? 306 : 250} V${index === 1 ? 126 : 70}`} />
      ))}
    </>
  );
}

// Many facts are available. Only the few that matter reach the model.
function Retrieval() {
  const picked = ['2-1', '5-0', '4-3', '1-5', '6-4'];
  const cells = Array.from({ length: 56 }, (_, index) => ({ column: index % 8, row: Math.floor(index / 8) }));
  const at = (column: number, row: number) => ({ x: 28 + column * 38, y: 46 + row * 38 });
  return (
    <>
      {picked.map((id, index) => {
        const [column, row] = id.split('-').map(Number);
        const { x, y } = at(column, row);
        return <FlowLine key={id} className="stroke-primary" delay={index * 0.8} d={`M${x} ${y} C${x + 130} ${y} 340 160 450 160`} />;
      })}
      {cells.map(({ column, row }) => {
        const { x, y } = at(column, row);
        const isPicked = picked.includes(`${column}-${row}`);
        return <circle key={`${column}-${row}`} cx={x} cy={y} r={isPicked ? 7 : 3.5} className={isPicked ? 'fill-primary' : 'fill-accent/45'} />;
      })}
      <circle cx={462} cy={160} r={74} className="pulse fill-primary/15" />
      <circle cx={462} cy={160} r={50} className="fill-background stroke-primary" strokeWidth={2} />
      <path d="M462 130 C465 152 470 157 492 160 C470 163 465 168 462 190 C459 168 454 163 432 160 C454 157 459 152 462 130 Z" className="fill-primary" />
    </>
  );
}

const visuals: Record<string, () => ReactNode> = {
  'Data Engineer': Streams,
  'Data Analyst': Dashboard,
  'Data Architect': Layers,
  'AI Data Engineer': Retrieval,
};

export function RoleVisual({ role }: { role: string }) {
  const Visual = visuals[role];
  if (!Visual) return null;
  return (
    <svg viewBox="0 0 560 320" fill="none" aria-hidden="true" className="h-auto w-full">
      <Visual />
    </svg>
  );
}
