import type { CSSProperties } from 'react';

interface ParticleSpec {
  id: string;
  kind: 'heart' | 'star' | 'dot';
  top: string;
  left: string;
  size: number;
  color: string;
  dur: string;
  delay: string;
  anim: 'animate-float-drift' | 'animate-float-sway' | 'animate-sparkle';
}

const PARTICLES: ParticleSpec[] = [
  { id: 'h1', kind: 'heart', top: '12%', left: '7%', size: 15, color: '#E89EB8', dur: '7.8s', delay: '0s', anim: 'animate-float-drift' },
  { id: 's1', kind: 'star', top: '18%', left: '86%', size: 16, color: '#D6B26E', dur: '4.6s', delay: '0.6s', anim: 'animate-sparkle' },
  { id: 's2', kind: 'star', top: '10%', left: '24%', size: 11, color: '#C5A6E2', dur: '5.2s', delay: '1.3s', anim: 'animate-sparkle' },
  { id: 'h2', kind: 'heart', top: '34%', left: '92%', size: 13, color: '#D79AC7', dur: '8.5s', delay: '1.1s', anim: 'animate-float-sway' },
  { id: 'd1', kind: 'dot', top: '42%', left: '5%', size: 7, color: '#E6CF9C', dur: '6.2s', delay: '0.4s', anim: 'animate-sparkle' },
  { id: 's3', kind: 'star', top: '62%', left: '9%', size: 14, color: '#D6B26E', dur: '4.8s', delay: '2.1s', anim: 'animate-sparkle' },
  { id: 'h3', kind: 'heart', top: '72%', left: '89%', size: 14, color: '#E89EB8', dur: '9.2s', delay: '0.8s', anim: 'animate-float-drift' },
  { id: 's4', kind: 'star', top: '84%', left: '16%', size: 12, color: '#BFA1DE', dur: '5.5s', delay: '1.7s', anim: 'animate-sparkle' },
  { id: 'd2', kind: 'dot', top: '26%', left: '76%', size: 6, color: '#F0B6C9', dur: '6.8s', delay: '0.2s', anim: 'animate-float-drift' },
  { id: 's5', kind: 'star', top: '79%', left: '74%', size: 11, color: '#D6B26E', dur: '4.4s', delay: '2.6s', anim: 'animate-sparkle' },
  { id: 'h4', kind: 'heart', top: '54%', left: '94%', size: 11, color: '#E4A8BE', dur: '8.1s', delay: '1.5s', anim: 'animate-float-sway' },
  { id: 'd3', kind: 'dot', top: '88%', left: '52%', size: 6, color: '#E6CF9C', dur: '5.8s', delay: '0.9s', anim: 'animate-sparkle' },
];

export function FloatingAtmosphere() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {PARTICLES.map((p) => {
        const style = {
          top: p.top,
          left: p.left,
          '--dur': p.dur,
          '--delay': p.delay,
        } as CSSProperties;

        return (
          <span key={p.id} style={style} className={`absolute ${p.anim}`}>
            {p.kind === 'heart' && (
              <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill={p.color}>
                <path d="M12 20.5s-7.5-4.6-9.5-9.1C1.1 8.1 3.1 4.5 6.8 4.5c2 0 3.7 1.1 5.2 2.9 1.5-1.8 3.2-2.9 5.2-2.9 3.7 0 5.7 3.6 4.3 6.9-2 4.5-9.5 9.1-9.5 9.1z" />
              </svg>
            )}
            {p.kind === 'star' && (
              <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill={p.color}>
                <path d="M12 1.5l2.1 8.4L22.5 12l-8.4 2.1L12 22.5l-2.1-8.4L1.5 12l8.4-2.1L12 1.5z" />
              </svg>
            )}
            {p.kind === 'dot' && (
              <span
                className="block rounded-full"
                style={{ width: p.size, height: p.size, backgroundColor: p.color }}
              />
            )}
          </span>
        );
      })}
    </div>
  );
}
