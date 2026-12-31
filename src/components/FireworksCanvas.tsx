import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

export interface FireworksHandle {
  launchBurst: (xRatio?: number, yRatio?: number) => void;
  launchCelebration: () => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
  shape: 'circle' | 'star' | 'heart';
  rotation: number;
  vRot: number;
}

interface Rocket {
  x: number;
  y: number;
  targetY: number;
  vy: number;
  color: string;
}

const PALETTE = [
  '#E07099', // blush rose
  '#F5B4CA', // pastel pink
  '#B695DB', // soft lavender
  '#D4BBEC', // pale lilac
  '#D9B160', // champagne gold
  '#F2D99B', // warm shimmer gold
  '#FFF2EC', // pearl cream
];

function drawStar(ctx: CanvasRenderingContext2D, r: number) {
  ctx.beginPath();
  for (let i = 0; i < 4; i++) {
    const outerAngle = (i * Math.PI) / 2;
    const innerAngle = outerAngle + Math.PI / 4;
    ctx.lineTo(Math.cos(outerAngle) * r * 1.4, Math.sin(outerAngle) * r * 1.4);
    ctx.lineTo(Math.cos(innerAngle) * r * 0.42, Math.sin(innerAngle) * r * 0.42);
  }
  ctx.closePath();
  ctx.fill();
}

function drawHeart(ctx: CanvasRenderingContext2D, r: number) {
  ctx.beginPath();
  ctx.moveTo(0, r * 0.5);
  ctx.bezierCurveTo(-r * 1.1, -r * 0.3, -r * 0.85, -r * 1.25, 0, -r * 0.48);
  ctx.bezierCurveTo(r * 0.85, -r * 1.25, r * 1.1, -r * 0.3, 0, r * 0.5);
  ctx.closePath();
  ctx.fill();
}

export const FireworksCanvas = forwardRef<FireworksHandle>(function FireworksCanvas(_, ref) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rocketsRef = useRef<Rocket[]>([]);
  const rafRef = useRef<number | null>(null);
  const reducedMotionRef = useRef<boolean>(false);

  const explode = (cx: number, cy: number) => {
    const count = 42;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
      const speed = 1.6 + Math.random() * 4.4;
      const roll = Math.random();
      const shape: Particle['shape'] = roll > 0.72 ? 'star' : roll > 0.58 ? 'heart' : 'circle';
      particlesRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 0.95,
        decay: 0.009 + Math.random() * 0.011,
        size: shape === 'circle' ? 2 + Math.random() * 2.4 : 3.2 + Math.random() * 2.8,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        shape,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.08,
      });
    }
  };

  useImperativeHandle(ref, () => ({
    launchBurst(xRatio, yRatio) {
      if (reducedMotionRef.current) return;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const x = (xRatio ?? 0.2 + Math.random() * 0.6) * w;
      const y = (yRatio ?? 0.16 + Math.random() * 0.34) * h;
      explode(x, y);
    },
    launchCelebration() {
      if (reducedMotionRef.current) return;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;

      const targets = [
        { x: 0.22, y: 0.26, delay: 0 },
        { x: 0.78, y: 0.24, delay: 180 },
        { x: 0.5, y: 0.19, delay: 360 },
        { x: 0.34, y: 0.38, delay: 620 },
        { x: 0.68, y: 0.34, delay: 800 },
      ];

      targets.forEach((t) => {
        window.setTimeout(() => {
          rocketsRef.current.push({
            x: t.x * w,
            y: h * 0.85,
            targetY: t.y * h,
            vy: -12 - Math.random() * 3,
            color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
          });
        }, t.delay);
      });
    },
  }));

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mq.matches;
    const onMqChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
    };
    mq.addEventListener('change', onMqChange);

    const canvas = canvasRef.current;
    if (!canvas) {
      return () => mq.removeEventListener('change', onMqChange);
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return () => mq.removeEventListener('change', onMqChange);
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // Subtle welcome burst shortly after load
    const introTimer = window.setTimeout(() => {
      if (!reducedMotionRef.current) {
        explode(window.innerWidth * 0.2, window.innerHeight * 0.24);
        window.setTimeout(() => {
          explode(window.innerWidth * 0.8, window.innerHeight * 0.22);
        }, 320);
      }
    }, 550);

    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      // Update rockets
      for (let i = rocketsRef.current.length - 1; i >= 0; i--) {
        const r = rocketsRef.current[i];
        r.y += r.vy;
        r.vy *= 0.965;

        ctx.save();
        ctx.globalAlpha = 0.82;
        ctx.fillStyle = r.color;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (r.y <= r.targetY || r.vy > -1.8) {
          explode(r.x, r.y);
          rocketsRef.current.splice(i, 1);
        }
      }

      // Update particles
      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.vx *= 0.968;
        p.vy = p.vy * 0.968 + 0.048;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vRot;
        p.alpha -= p.decay;

        if (p.alpha <= 0.01) {
          particlesRef.current.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        if (p.shape === 'star') {
          drawStar(ctx, p.size);
        } else if (p.shape === 'heart') {
          drawHeart(ctx, p.size);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      window.clearTimeout(introTimer);
      window.removeEventListener('resize', resize);
      mq.removeEventListener('change', onMqChange);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 h-full w-full"
    />
  );
});
