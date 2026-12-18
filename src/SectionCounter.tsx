import { useEffect, useRef, useState } from 'react';

export default function SectionCounter({ total, as: Tag = 'strong' }: { total: number; as?: 'span' | 'strong' }) {
  const counterRef = useRef<HTMLElement>(null);
  const current = useRef(0);
  const lastVisit = useRef(0);
  const [visit, setVisit] = useState(0);
  const [animated, setAnimated] = useState<number | null>(null);

  useEffect(() => {
    const counter = counterRef.current;
    if (!counter || !('IntersectionObserver' in window)) return;

    let visitNumber = 0;
    let entered = false;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) {
          entered = false;
          setVisit(0);
        } else if (!entered && entry.intersectionRatio >= 0.5) {
          entered = true;
          setVisit(++visitNumber);
        }
      }
    }, { threshold: [0, 0.5] });
    observer.observe(counter);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visit) {
      setAnimated(null);
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const from = lastVisit.current === visit ? current.current : 0;
    lastVisit.current = visit;
    current.current = from;
    let frame = 0;
    function finish() {
      cancelAnimationFrame(frame);
      current.current = total;
      setAnimated(null);
    }

    if (reducedMotion.matches || total <= from) {
      finish();
      return;
    }

    const started = performance.now();
    const duration = Math.min(1150, (total - from) * 55);
    function tick(now: number) {
      const progress = Math.max(0, Math.min(1, (now - started) / duration));
      if (progress === 1) {
        finish();
        return;
      }
      const eased = 1 - (1 - progress) ** 2;
      current.current = from + Math.floor((total - from) * eased);
      setAnimated(current.current);
      frame = requestAnimationFrame(tick);
    }

    function handleMotionChange() {
      if (reducedMotion.matches) finish();
    }

    setAnimated(from);
    frame = requestAnimationFrame(tick);
    reducedMotion.addEventListener('change', handleMotionChange);
    return () => {
      cancelAnimationFrame(frame);
      reducedMotion.removeEventListener('change', handleMotionChange);
    };
  }, [visit, total]);

  return (
    <Tag ref={counterRef} className="section-counter" data-animating={animated !== null || undefined}>
      <span className="section-counter-value">{total}</span>
      {animated !== null && <span className="section-counter-animation" aria-hidden="true">{animated}</span>}
    </Tag>
  );
}
