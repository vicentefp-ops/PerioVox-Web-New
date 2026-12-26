import type {ReactNode} from 'react';

// Each illustration is labelled by the adjacent text. Only the meaningful
// part of the drawing moves, leaving the outline and the labels stable.
const marks = {
 database: <>
  <path className="ci-tint" d="M7 11v26c0 3.4 7.6 6 17 6s17-2.6 17-6V11"/>
  <ellipse cx="24" cy="11" rx="17" ry="6" fill="var(--ci-base)"/>
  <path d="M7 24c0 3.4 7.6 6 17 6s17-2.6 17-6"/>
  {[22,35].map((y,i)=><circle key={y} className="ci-dot ci-light" cx="33" cy={y} r="1.85" style={{animationDelay:i*.45+'s'}}/>)}
 </>,
 users: <>
  <g className="ci-accent ci-member">
   <circle cx="11" cy="18" r="5"/>
   <path d="M12 37H3v-3a9 9 0 0 1 13-8"/>
  </g>
  <g className="ci-accent ci-member" style={{animationDelay:'.4s'}}>
   <circle cx="37" cy="18" r="5"/>
   <path d="M36 37h9v-3a9 9 0 0 0-13-8"/>
  </g>
  <circle className="ci-tint" cx="24" cy="13" r="7"/>
  <path className="ci-tint" d="M11 41v-4a13 13 0 0 1 26 0v4Z"/>
 </>,
 languages: <>
  <circle className="ci-tint" cx="24" cy="24" r="18.5"/>
  <path d="M7.5 16h33m-33 16h33M24 5.5c-10 5-11 30 0 37m0-37c10 5 11 30 0 37"/>
  <rect x="2" y="16" width="44" height="16" rx="8" fill="var(--ci-base)" stroke="none"/>
  {[3,8,14,7,18,11,5,9,3].map((h,i)=><path key={i} className="ci-accent ci-voice" d={`M${6+i*4.5} ${24-h/2}v${h}`} strokeWidth="2.7" style={{animationDelay:-i*.18+'s'}}/>)}
 </>,
 access: <>
  <path className="ci-shackle" d="M14 21v-6a10 10 0 0 1 20 0v5"/>
  <rect className="ci-tint" x="9" y="20" width="30" height="22" rx="5"/>
  <path className="ci-accent ci-trace" pathLength="1" strokeWidth="3" d="m18 31 4 4 8-8"/>
 </>,
 student: <>
  <path className="ci-tint" d="M11 22v10q13 10 26 0V22"/>
  <path fill="var(--ci-base)" d="m3 18 21-10 21 10-21 10Z"/>
  <path className="ci-accent" d="m24 18 16 7"/>
  <g className="ci-accent ci-tassel"><path d="M40 25v9m-2 5 2-5 2 5"/><circle cx="40" cy="33" r="1.4"/></g>
 </>,
 teaching: <>
  <path className="ci-tint" d="M24 40c-5-4-12-5-20-4V11c8-1 15 0 20 4 5-4 12-5 20-4v25c-8-1-15 0-20 4Zm0-25v25"/>
  <path className="ci-accent ci-trace" pathLength="1" d="M10 19q5 0 9 2m-9 5q5 0 9 2m11-7q4-2 8-2m-8 9q4-2 8-2"/>
 </>,
 campus: <>
  <path className="ci-tint" d="M4 17 24 6l20 11v3H4Z"/>
  <circle className="ci-dot" cx="24" cy="14" r="2"/>
  {[10,19,29,38].map((x,i)=><path className="ci-accent ci-column" key={x} d={`M${x} 24v11`} strokeWidth="3.5" style={{animationDelay:.14*i+'s'}}/>)}
  <path d="M7 39h34M3 43h42"/>
 </>,
 science: <>
  <path className="ci-tint" stroke="none" d="M14 28q6-3 10 0t10 0l6 10-3 3H11l-3-3Z"/>
  <path d="M17 6h14m-12 0v13L8 36q-3 6 4 6h24q7 0 4-6L29 19V6"/>
  <path className="ci-accent" d="M14 28q5-3 10 0t10 0"/>
  {[19,26,30].map((x,i)=><circle className="ci-dot ci-bubble" cx={x} cy={i===1?32:36} r={i===1?2:1.55} key={x} style={{animationDelay:-i*.77+'s'}}/>)}
 </>,
 record: <>
  <rect className="ci-tint" x="8" y="8" width="32" height="35" rx="4"/>
  <rect x="16" y="4" width="16" height="8" rx="3" fill="var(--ci-base)"/>
  <path className="ci-accent ci-trace" pathLength="1" d="M15 21h18m-18 7h18m-18 7h11"/>
 </>,
 mic: <>
  <rect className="ci-tint" x="17" y="5" width="14" height="23" rx="7"/>
  <path d="M12 22a12 12 0 0 0 24 0M24 34v8m-6 0h12"/>
  <path className="ci-accent ci-voice" d="M5 15v7m4-11v13m30-13v13m4-9v7" strokeWidth="2.8"/>
 </>,
 explain: <>
  <path d="M18 29v1q0 6 6 6h9l7 6v-6q4 0 4-5V20q0-5-6-5h-3"/>
  <path className="ci-tint" d="M4 12q0-6 6-6h18q6 0 6 6v10q0 6-6 6H16l-8 6v-6q-4 0-4-6Z"/>
  {[12,19,26].map((x,i)=><circle className="ci-dot ci-speak" cx={x} cy="17" r="2.1" key={x} style={{animationDelay:i*.2+'s'}}/>)}
 </>,
 chart: <>
  <path d="M6 6v35h37"/>
  <path opacity=".6" strokeDasharray="3 4" d="m11 24 10-10 10 5 11-11"/>
  <path className="ci-accent ci-trace" pathLength="1" d="m11 32 10-9 10 6 11-10"/>
  <circle className="ci-dot ci-signal" cx="42" cy="19" r="3"/>
 </>,
 calendar: <>
  <rect className="ci-tint" x="5" y="9" width="38" height="33" rx="5"/>
  <path d="M14 5v8M34 5v8M5 19h38"/>
  <path className="ci-accent ci-trace" pathLength="1" strokeWidth="3" d="m17 30 5 5 10-10"/>
 </>,
 project: <>
  <path className="ci-tint" d="M11 5h18l9 9v29H11Zm18 0v10h9"/>
  <path d="M17 20h8"/>
  {[8,13,10].map((h,i)=><path key={i} className="ci-accent ci-column" strokeWidth="3" d={`M${18+6*i} 36v-${h}`} style={{animationDelay:.2*i+'s'}}/>)}
 </>,
 plan: <>
  <circle cx="22" cy="26" r="17" className="ci-tint"/>
  <circle cx="22" cy="26" r="10"/>
  <circle cx="22" cy="26" r="3" className="ci-dot"/>
  <path className="ci-accent ci-arrow" d="M22 26 36 12m0 0V8l7-5v7l-6 3h-3"/>
 </>,
 settings: <>
  {[11,24,37].map((y,i)=><g key={y}>
   <path d={`M6 ${y}h36`}/>
   <circle className="ci-accent ci-slide" cx={i===1?32:16} cy={y} r="4.5" fill="var(--ci-base)" style={{animationName:i===1?'ci-left':'ci-right',animationDelay:i*.45+'s'}}/>
  </g>)}
 </>,
 clinic: <>
  <path className="ci-tint" d="M9 42V7h30v35M4 42h40M19 42V30h10v12"/>
  <path className="ci-accent ci-signal" strokeWidth="3.5" d="M24 13v10m-5-5h10"/>
 </>,
 expand: <>
  <path className="ci-accent ci-trace" pathLength="1" d="M24 22v-9M19 29 11 35m18-6 8 6"/>
  <g className="ci-tint"><circle cx="24" cy="8" r="5"/><circle cx="8" cy="38" r="5"/><circle cx="40" cy="38" r="5"/></g>
  <circle cx="24" cy="26" r="6" className="ci-dot ci-signal"/>
 </>,
 privacy: <>
  <path className="ci-tint" d="M24 4 41 11v11q0 14-17 22Q7 36 7 22V11Z"/>
  <path className="ci-accent ci-trace" pathLength="1" d="m16 24 6 6 11-12" strokeWidth="3"/>
 </>
} satisfies Record<string,ReactNode>;

export type CampusMark=keyof typeof marks;
export default function CampusIcon({name}:{name:CampusMark}){
 return <svg className="campus-icon" data-mark={name} width="48" height="48" viewBox="0 0 48 48"
   fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round"
   aria-hidden="true" focusable="false">{marks[name]}</svg>
}
