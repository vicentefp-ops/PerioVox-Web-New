import {useEffect, useRef} from 'react';
import {ArrowUpRight} from 'lucide-react';
import type {Language} from './translations';
import {useReducedMotion} from './useReducedMotion';
import './insights-teaser.css';

const content = {
  es: {
    title: ['Lo que tus cifras', 'no te cuentan.'],
    intro: 'Un periodontograma cuenta la historia de un paciente.',
    question: '¿Qué revelan miles de ellos?',
    detail: 'Explora el Big Data periodontal de tu red. Descubre qué patrones se repiten en cientos de clínicas y dónde cambian las necesidades de atención.',
    link: 'Descubre PerioVox Insights',
  },
  en: {
    title: ['What your numbers', 'don’t tell you.'],
    intro: 'One periodontal chart tells one patient’s story.',
    question: 'What can thousands reveal?',
    detail: 'Explore periodontal data at scale. Uncover patterns across hundreds of clinics and see where care needs are changing.',
    link: 'Discover PerioVox Insights',
  },
};

function drawWave(ctx:CanvasRenderingContext2D, width:number, height:number, elapsed:number){
  ctx.clearRect(0,0,width,height);
  const mobile = width <= 780;
  const span = width * (mobile ? 1.35 : .73);
  const left = width * (mobile ? -.16 : .397);
  const scale = Math.min(span/960,height/535);
  const t = elapsed * .00082;
  const highlights: [number,number][] = [];
  for(let row=0; row<=54; row++){
    const z = row/54;
    const radius = scale*(.95+z*1.65);
    for(let i=0; i<137; i++){
      const u = i/136;
      const x = left+span*(u+.045*Math.sin(z*5+u*4+t*.16));
      if(x < 0 || x > width+6)continue;
      const y = height*((mobile ? .30 : .315)+z*.377
        -.213*Math.sin(10.6*u-3.1*z+t*.22-2.7)*Math.sin(Math.PI*u)
        -.055*Math.cos(17*u+z*4+t*.31)+.025*Math.sin(10*z-8*u));
      ctx.beginPath();
      ctx.arc(x,y,radius,0,Math.PI*2);
      ctx.fillStyle = 'hsla('+(192+z*16-14*Math.cos(u*11+z))+',92%,'+(62-z*20)+'%,'+(.34+z*.55)+')';
      ctx.fill();
      if((row*31+i*131)%547===32 && u>.24 && u<.81)highlights.push([x,y]);
    }
  }
  for(const [x,y] of highlights){
    ctx.beginPath();
    ctx.arc(x,y,scale*11,0,Math.PI*2);
    ctx.fillStyle='#0085ef24';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x,y,scale*5.8,0,Math.PI*2);
    ctx.fillStyle='#009bf3';
    ctx.fill();
    ctx.strokeStyle='white';
    ctx.lineWidth=scale*2;
    ctx.stroke();
  }
}

function InsightsWave(){
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  useEffect(()=>{
    const canvas=ref.current;
    const ctx=canvas?.getContext('2d');
    if(!canvas || !ctx)return;
    let visible=false, frame=0, start=0, last=-Infinity, width=0, height=0;
    const paint=(ms:number)=>drawWave(ctx,width,height,ms);
    const resize=()=>{
      if(!visible)return;
      width=canvas.clientWidth;
      height=canvas.clientHeight;
      const ratio=Math.min(window.devicePixelRatio || 1,2);
      canvas.width=Math.round(width*ratio);
      canvas.height=Math.round(height*ratio);
      ctx.setTransform(ratio,0,0,ratio,0,0);
      paint(Math.max(0,last));
    };
    const tick=(now:number)=>{
      const elapsed=Math.min(4500,now-start);
      if(elapsed-last>=32 || elapsed===4500){
        paint(elapsed);
        last=elapsed;
      }
      if(elapsed<4500)frame=requestAnimationFrame(tick);
    };
    const observer=new IntersectionObserver(([entry])=>{
      cancelAnimationFrame(frame);
      visible=entry.isIntersecting;
      if(!visible)return;
      last=0;
      start=performance.now();
      resize();
      if(!reduced)frame=requestAnimationFrame(tick);
    });
    const dimensions=new ResizeObserver(resize);
    dimensions.observe(canvas);
    observer.observe(canvas);
    return ()=>{observer.disconnect(); dimensions.disconnect(); cancelAnimationFrame(frame)};
  },[reduced]);
  return <canvas className="insights-wave" ref={ref} aria-hidden="true"/>;
}

export default function InsightsTeaser({lang}:{lang:Language}){
  const copy=content[lang];
  return <section id="insights" className="insights-teaser" aria-labelledby="insights-title">
    <div className="section-wrap">
      <div className="insights-wordmark">
        <img src="/media/logo-periovox-transparent.svg?v=2" width="598" height="184" alt="PerioVox"/>
        <span><i aria-hidden="true">▂▅▇</i> Insights</span>
      </div>
      <h2 id="insights-title">{copy.title[0]} <span>{copy.title[1]}</span></h2>
      <p>{copy.intro} <strong>{copy.question}</strong></p>
      <p>{copy.detail}</p>
      <a className="button" href={lang==='es'?'/es/insights/':'/insights/'}>
        {copy.link}<ArrowUpRight size={20} aria-hidden="true"/>
      </a>
    </div>
    <InsightsWave/>
  </section>;
}
