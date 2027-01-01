import assert from 'node:assert/strict';
import {createServer} from 'vite';
import {JSDOM} from 'jsdom';
import {readFile} from 'node:fs/promises';
import {renderPatientDemo} from './patient-demo.mjs';
const server=await createServer({server:{middlewareMode:true,hmr:false,ws:false},appType:'custom'});
try{
 const {getVoiceDemoFrame,getProbeTrace,getVisitSeries}=await server.ssrLoadModule('/src/InstitutionExperience.tsx');
 let index=0,elapsed=0,steps=0;const measured=[],teeth=new Set();
 do{
  const f=getVoiceDemoFrame(index);
  assert(f.duration>0);
  assert(f.record.depths.length===6);
  assert(f.record.depths.every(value=>Number.isInteger(value)&&value>=0));
  const {points,offset}=getProbeTrace(index);
  const side=f.phase>=4?3:0;
  assert.equal(offset,side);
  assert.equal(points.length,f.toothIndex*3+f.count-side);
  assert(points.every(({x,y},i)=>x>=0&&x<=1050&&y>=0&&y<=350&&(!i||x>points[i-1].x)));
  if(f.count>0)assert.equal(points.at(-1).mm,f.record.depths[f.count-1]);
  teeth.add(f.record.tooth);
  if(f.phase>=1&&f.phase<=6)measured.push(f.measurement);
  elapsed+=f.duration;steps++;index=f.next;
  assert(steps<=60,'Demo never returns to its first frame');
 }while(index!==0);
 assert.equal(teeth.size,6);
 assert.deepEqual(measured,Array.from({length:36},(_,i)=>i+1));
 assert.equal(steps,48);
 assert(elapsed>=30000&&elapsed<=60000,'Demo loop should last 30–60 seconds');
 assert.equal(getVoiceDemoFrame(47).next,0);
 assert.equal(getVoiceDemoFrame(47).measurement,36);
 console.log('Institution dictation loop verified: '+measured.length+' readings, '+teeth.size+' teeth, '+(elapsed/1000).toFixed(1)+' seconds, wraps automatically.');
 for(const palatal of [false,true]){
  const series=getVisitSeries(palatal);
  assert.equal(series.length,18);
  for(const [i,point] of series.entries()){
   const tooth=getVoiceDemoFrame(Math.floor(i/3)*8).record;
   assert.equal(point.tooth,tooth.tooth);
   assert.equal(point.initial,tooth.depths[i%3+(palatal?3:0)]);
   assert(Number.isInteger(point.follow)&&point.follow>=0&&point.follow<=6);
  }
 }
 const {renderRoute,siteRoutes}=await server.ssrLoadModule('/src/entry-server.tsx');
 const {alignHomeAnchor}=await server.ssrLoadModule('/src/home-anchor.ts');
 const extractFooter=markup=>markup.match(/<footer\b[\s\S]*?<\/footer>/g);
 for(const lang of ['es','en']){
  const page=kind=>renderRoute(siteRoutes.find(route=>route.lang===lang&&route.kind===kind));
  const home=page('home'),institution=page('institutions'),insightsPage=page('insights');
  const prefix=lang==='es'?'/es/':'/';
  const institutions=lang==='es'?'/es/instituciones/':'/institutions/';
  for(const [html,base] of [[home,''],[institution,prefix],[insightsPage,prefix]]){
   const menu=html.match(/<nav class="desktop-nav"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
   assert(menu,'Missing site navigation');
   const links=Array.from(menu.matchAll(/<a href="([^"]+)"/g),match=>match[1]);
   assert.deepEqual(links,[base+'#top',base+'#gbt',base+'#integrations',institutions,prefix+'insights/',prefix+'journal/']);
  }
  for(const id of ['how','platform','gbt','integrations'])assert(home.includes('id="'+id+'"'));
  const homeDoc=new JSDOM(home).window.document;
  assert(homeDoc.querySelector('#top .hero #hero-title'), 'The platform link must reach the homepage hero');
  assert(homeDoc.querySelector('#patient a[href="#platform"]'), 'Keep the patient reports shortcut on the tools section');
  // Follow the actual Insights links and simulate the globe expanding after the initial jump.
  const menuDoc=new JSDOM(insightsPage,{url:'https://periovox.ai'+prefix+'insights/'}).window.document;
  for(const id of ['gbt','integrations']){
   const href=menuDoc.querySelector('.desktop-nav a[href$="#'+id+'"]').href;
   const {window:w}=new JSDOM(home,{url:href,pretendToBeVisual:true});
   const target=w.document.getElementById(id);
   if(id==='gbt')assert.match(target.querySelector('h2').textContent,/EMS/);
   const calls=[];
   target.scrollIntoView=options=>calls.push(options);
   const tick=()=>new Promise(resolve=>w.requestAnimationFrame(resolve));
   alignHomeAnchor(w);
   await tick();
   assert.deepEqual(calls,[{block:'start',behavior:'instant'}]);
   alignHomeAnchor(w);
   w.dispatchEvent(new w.Event('wheel'));
   await tick();
   assert.equal(calls.length,1,'Do not override manual scrolling');
   w.close();
  }
  const insights=new JSDOM(insightsPage,{url:'https://periovox.ai'+prefix+'insights/'}).window.document;
  assert.equal(insights.querySelector('.site-header .brand')?.getAttribute('href'),prefix);
  assert.equal(insights.querySelector('.desktop-nav a[aria-current="page"]')?.textContent,'Insights');
  assert.equal(insights.querySelector('.site-header .login')?.href,'https://app.periovox.ai/');
  assert.deepEqual([...insights.querySelectorAll('.language-switch a')].map(a=>a.pathname),['/es/insights/','/insights/']);
  assert(insights.querySelector('.menu-button[aria-controls="mobile-nav"]'));
  assert(insights.querySelector('.ix-launch'));
  assert(insights.querySelector('.ix-hero a[href="#obi"]'));
  assert.equal(insights.querySelectorAll('#obi .obi-tools article').length,4);
  assert.equal(insights.querySelectorAll('#languages li[lang]').length,6);
  assert.deepEqual([...insights.querySelectorAll('.obi-stats strong')].map(e=>e.textContent),['6','99']);
  const publicDemo='https://periovox-insights-demo.vercel.app/';
  assert.equal(insights.querySelector('#demo .ix-launch').href,publicDemo);
  assert.equal(insights.querySelector('.ix-hero .ix-launch').href,publicDemo);
  assert.equal(insights.querySelector('#obi .obi-open').href,publicDemo+'#obi');
  assert(!/demo privada|private demo|acceso privado|private preview/i.test(insights.body.textContent));
  const localDemo=await readFile('dist/insights-demo.html','utf8');
  assert(localDemo.includes('function openObi()')&&localDemo.includes('function browserLanguage('));
  assert(!localDemo.includes('_vercel_share'));
  assert.equal(extractFooter(insightsPage)?.length,1);
  assert.deepEqual(extractFooter(insightsPage),extractFooter(home),'Insights footer must match the home page in '+lang);
  assert.equal(insights.querySelectorAll('#contact').length,1);
  assert(insights.querySelector('footer #contact'));
  assert(insights.querySelector('a.whatsapp'));
  const request=insights.querySelector('#presentation details');
  request.querySelector('summary').click();
  assert(request.open);
  assert(request.querySelector('a[href^="https://wa.me/"]'));
  assert(request.querySelector('a[href^="mailto:info@periovox.ai"]'));
  const doc=new JSDOM(institution).window.document;
  assert(doc.querySelector('#qr [aria-controls="ip-stage-2"]')?.textContent.includes('QR'));
  const {path,html}=renderPatientDemo(lang);
  assert.equal(path,lang==='es'?'/es/demo-paciente/':'/patient-demo/');
  assert.equal(await readFile('dist'+path+'index.html','utf8'),html);
  const demo=new JSDOM(html).window.document;
  assert.equal(demo.documentElement.lang,lang);
  assert.equal(demo.querySelector('input:checked').id,'review');
  demo.querySelector('label[for="first"]').click();
  assert.equal(demo.querySelector('input:checked').id,'first');
  assert.equal(demo.querySelectorAll('.measure').length,3);
  assert.equal(demo.querySelectorAll('.finding').length,5);
  assert.equal(demo.querySelectorAll('.risk-box dt').length,2);
  assert(demo.querySelector('.progress .first').textContent.includes(lang==='es'?'Tu punto de partida':'Your starting point'));
  assert(demo.querySelector('.progress .review').textContent.includes(lang==='es'?'Tu evolución':'Your progress'));
  assert(demo.querySelector('.measure').textContent.includes(lang==='es'?'3,3 mm':'3.3 mm'));
  assert(!/Percepción del Paciente|Patient Perception/i.test(html));
  assert.equal(demo.querySelector('footer a').getAttribute('href'),institutions+'#qr');
  assert(!demo.querySelector('script,form,iframe'));
  assert(!html.includes('_vercel_share'));
  const qr=await readFile('dist/media/patient-demo-'+lang+'.svg','utf8');
  assert(qr.includes('<svg')&&!qr.includes('_vercel_share'));
  const band=doc.querySelector('.campus-hero + .ip-stats');
  assert(band&&band.nextElementSibling?.matches('.ip-section-nav'),'Missing institutional statistics before navigation');
  const stats=Array.from(band.children,cell=>[cell.querySelector('svg')?.dataset.mark,cell.querySelector('strong')?.textContent,cell.querySelector(':scope > span')?.textContent]);
  assert.deepEqual(stats,lang==='es'?[
   ['database','1','sola base de datos'],['users','∞','número de usuarios ilimitado'],
   ['languages','99','idiomas de dictado'],['access','0 €','Universidades\nInscripción y acceso\ngratis para siempre']
  ]:[
   ['database','1','shared database'],['users','∞','unlimited users'],
   ['languages','99','dictation languages'],['access','$0','Universities\nFree registration\nand access forever']
  ]);
  assert.equal(extractFooter(institution)?.length,1);
  assert.deepEqual(extractFooter(institution),extractFooter(home),'Footer must match home page in '+lang);
  assert(institution.includes('class="whatsapp"'));
  assert.equal(institution.match(/<button[^>]+aria-pressed=["'][^>]+><span>1[1-6]<\/span>/g)?.length,6);
 }
 console.log('Both institution pages share the full home footer and six tooth controls.');
}finally{await server.close()}
