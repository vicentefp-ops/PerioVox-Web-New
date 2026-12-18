import { useEffect, useRef, useState } from 'react';

export default function ReachCounter({ total }: { total: number }) {
  const counterRef = useRef<HTMLElement>(null);
  const current = useRef(0);
  const [entered, setEntered] = useState(false);
  const [animated, setAnimated] = useState<number | null>(null);

  useEffect(() => {
    const counter = counterRef.current;
    if (!counter || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.5) return;
      setEntered(true);
      observer.disconnect();
    }, { threshold: 0.5 });
    observer.observe(counter);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!entered) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const from = current.current;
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
      const progress = Math.min(1, (now - started) / duration);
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
  }, [entered, total]);

  return (
    <strong ref={counterRef} className="reach-count">
      <span className={animated === null ? undefined : 'reach-count-sizing'}>{total}</span>
      {animated !== null && <span className="reach-count-animated" aria-hidden="true">{animated}</span>}
    </strong>
  );
}
