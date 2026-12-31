import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useMotionValueEvent, useScroll, useTransform } from 'motion/react';
import { useReducedMotion } from './useReducedMotion';
import { homeChart, type Language } from './translations';
import './chart-scroll.css';

const labels = {
  es: {
    eyebrow: 'Caso de ejemplo, paso a paso',
    title: 'Del primer dato al periodontograma.',
    staticDescription: 'Registro vestibular del maxilar superior, del 18 al 28.',
    description: 'Desliza para seguir el registro vestibular del maxilar superior, del 18 al 28.',
    complete: 'REGISTRO COMPLETO',
    note: 'Los implantes y los dientes ausentes se identifican durante la exploración.',
    altReveal: 'Periodontograma vestibular del maxilar superior de ejemplo mientras se completa por voz con PerioVox.',
    altFinal: 'Periodontograma vestibular del maxilar superior de ejemplo, completado por voz con PerioVox.',
  },
  en: {
    eyebrow: 'An example case, step by step',
    title: 'From the first finding to the full chart.',
    staticDescription: 'Maxillary buccal record, from tooth 18 to 28.',
    description: 'Scroll through the maxillary buccal record, from tooth 18 to 28.',
    complete: 'CHART COMPLETE',
    note: 'Implants and missing teeth are identified during the examination.',
    altReveal: 'Example maxillary buccal periodontal chart filling in by voice with PerioVox.',
    altFinal: 'Completed example of a maxillary buccal periodontal chart filled in by voice with PerioVox.',
  },
};

export default function ChartScroll({ lang }: { lang: Language }) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const panDistance = useMotionValue(0);
  const [complete, setComplete] = useState(false);
  const reduce = useReducedMotion();
  const t = labels[lang];

  const chart = homeChart[lang];

  useEffect(() => {
    const canvas = canvasRef.current;
    const frame = canvas?.parentElement;
    if (!canvas || !frame) return;
    const measure = () => panDistance.set(Math.max(0, canvas.offsetWidth - frame.clientWidth));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [reduce, panDistance]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  // Both layers share the same bounds. The row labels occupy the first 11%.
  const revealX = useTransform(scrollYProgress, [0.025, 0.94], [11, 100]);
  const revealClip = useTransform(revealX, x => `inset(0 ${100 - x}% 0 0)`);
  const scanLeft = useTransform(revealX, x => `${x}%`);
  const scanOpacity = useTransform(scrollYProgress, [0, 0.025, 0.91, 0.94], [0, 1, 1, 0]);
  const progressScale = useTransform(scrollYProgress, [0, 0.94], [0, 1]);
  const panProgress = useTransform(scrollYProgress, [0.08, 0.90], [0, 1]);
  const mobilePan = useTransform(() => -panDistance.get() * panProgress.get());

  useMotionValueEvent(scrollYProgress, 'change', value => {
    setComplete(previous => previous === (value >= 0.94) ? previous : value >= 0.94);
  });

  return (
    <section className="chart-story" id="chart" ref={sectionRef} aria-labelledby="chart-story-title">
      <div className="chart-story-sticky">
        <div className="chart-story-heading">
          <span className="chart-story-eyebrow"><i aria-hidden="true" />{t.eyebrow}</span>
          <h2 id="chart-story-title">{t.title}</h2>
          <p>{reduce ? t.staticDescription : t.description}</p>
        </div>

        <div className="chart-story-frame">
          <div className="chart-story-frame-top" aria-hidden="true"><span>PERIOVOX / {lang === 'es' ? 'ÁREA CLÍNICA' : 'CLINICAL WORKSPACE'}</span><span>{chart.arch}</span></div>
          <div className="chart-story-window">
            {reduce ? (
              <img className="chart-story-reduced" src={chart.final} alt={t.altFinal} width="2500" height="1200" loading="lazy" decoding="async" />
            ) : (
              <motion.div ref={canvasRef} className="chart-story-canvas" style={{ x: mobilePan }}>
                <img className="chart-story-start" src={chart.start} alt="" width="2500" height="1200" loading="lazy" decoding="async" />
                <motion.img className="chart-story-reveal" src={chart.final} alt={t.altReveal} width="2500" height="1200" loading="lazy" decoding="async" style={{ clipPath: revealClip }} />
                <motion.div className="chart-story-scan" style={{ left: scanLeft, opacity: scanOpacity }} />
              </motion.div>
            )}
          </div>
        </div>

        <div className="chart-story-footer">
          <div className="chart-story-progress" aria-hidden="true"><motion.span style={{ scaleX: reduce ? 1 : progressScale }} /></div>
          <span className="chart-story-status" role="status">{reduce || complete ? t.complete : ''}</span>
          <p>{t.note}</p>
        </div>
      </div>
    </section>
  );
}
