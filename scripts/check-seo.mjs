import assert from 'node:assert/strict';
import {readFile,access,writeFile,stat} from 'node:fs/promises';
import {createServer} from 'vite';
const origin='https://periovox.ai';
const server=await createServer({server:{middlewareMode:true,hmr:false,ws:false},appType:'custom'});
const decode=s=>s.replace(/&amp;/g,'&').replace(/&#x27;|&#39;/g,"'").replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>');
const text=s=>decode(s.replace(/<script\b[\s\S]*?<\/script>/g,'').replace(/<style\b[\s\S]*?<\/style>/g,'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim());
function attrs(tag){return Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(m=>[m[1],decode(m[2])]))}
const results=[];
try{
 const wordmark=await readFile('dist/media/logo-periovox-transparent.svg','utf8');
 assert.match(wordmark,/<path\b/,'The header logo must use vector outlines');
 assert.doesNotMatch(wordmark,/<image\b|data:image\//i,'Do not embed a bitmap in the header logo');
 const {siteRoutes,metadata}=await server.ssrLoadModule('/src/entry-server.tsx');
 const titles=new Set();const descriptions=new Set();const linked=new Map();const languages=new Map();
 for(const route of siteRoutes){
  const file=`dist${route.path}index.html`;const html=await readFile(file,'utf8');const expected=metadata(route);
  if (['home','institutions','insights'].includes(route.kind)) {
   const footer=html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0]??'';
   assert(footer.includes('/media/logo-periovox-transparent.svg?v=3'),`Approved vector logo missing from footer: ${file}`);
   assert(!footer.includes('/media/logo-periovox.png'),`Legacy footer logo: ${file}`);
  }
  const title=decode(html.match(/<title>([^<]+)<\/title>/)?.[1]??'');const h1=[...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)];
  const links=[...html.matchAll(/<link\b[^>]+>/g)].map(m=>attrs(m[0]));const metas=[...html.matchAll(/<meta\b[^>]+>/g)].map(m=>attrs(m[0]));
  const description=metas.find(m=>m.name==='description')?.content;
  assert.equal(title,expected.title,`Wrong title: ${file}`);assert(title.length<=65,`Long title (${title.length}): ${title}`);assert(!titles.has(title),`Duplicate title: ${file}`);titles.add(title);
  assert.equal(description,expected.description);assert(description.length<=160,`Long description (${description.length}): ${file}`);assert(!descriptions.has(description),`Duplicate description: ${file}`);descriptions.add(description);
  if(route.kind==='resources'){
   let previous=0;
   for(const heading of html.matchAll(/<h([1-6])\b/g)){const level=Number(heading[1]);assert(level<=previous+1,`Heading level skipped: ${file}`);previous=level;}
  }
  assert.equal(h1.length,1,`One H1 required: ${file}`);if(route.guide)assert.equal(text(h1[0][1]),route.guide.h1);
  assert(html.startsWith(`<!doctype html><html lang="${route.lang}">`),`Wrong document language: ${file}`);
  assert.equal(links.filter(l=>l.rel==='canonical').length,1);assert.equal(links.find(l=>l.rel==='canonical').href,expected.url);
  if(route.kind!=='journal'){
   const config=JSON.parse(await readFile('vercel.json','utf8'));
   for(const source of [...(route.path==='/'?[]:[route.path.replace(/\/$/,'')]),route.path+'index.html'])assert(config.redirects.some(r=>r.source===source&&r.destination===route.path&&r.permanent===true),`Missing canonical redirect: ${source}`);
  }
  await access('dist'+new URL(expected.image).pathname);
  const alternates=links.filter(l=>l.rel==='alternate');assert.equal(alternates.length,3);
  const en=origin+(route.lang==='en'?route.path:route.alternate);const es=origin+(route.lang==='es'?route.path:route.alternate);
  assert.equal(alternates.find(l=>l.hreflang==='en')?.href,en);assert.equal(alternates.find(l=>l.hreflang==='es')?.href,es);assert.equal(alternates.find(l=>l.hreflang==='x-default')?.href,en);
  assert.equal(metas.find(m=>m.property==='og:url')?.content,expected.url);assert.equal(metas.find(m=>m.property==='og:title')?.content,title);
  assert(!metas.find(m=>m.name==='robots').content.includes('noindex'));
  const scripts=[...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];assert.equal(scripts.length,1);const schema=JSON.parse(scripts[0][1]);const nodes=schema['@graph'];
  const softwareNodes=nodes.filter(n=>[].concat(n['@type']).includes('SoftwareApplication'));const software=softwareNodes.find(n=>n.name==='PerioVox');assert(software,'Missing PerioVox SoftwareApplication');assert.equal(softwareNodes.filter(n=>n.name==='PerioVox').length,1,'One PerioVox SoftwareApplication node');assert.equal(software.applicationCategory,'HealthApplication');assert.equal(software.operatingSystem,'Web browser');assert.equal(software.offers.price,0);assert.equal(software.isAccessibleForFree,true);assert.equal(software.softwareVersion,'2.1');assert(software.featureList.includes(route.lang==='es'?'Dictado unificado':'Unified dictation'));assert(software.featureList.includes(route.lang==='es'?'Protocolo de visita':'Visit protocol'));assert.deepEqual(software.inLanguage,['es','en','fr','pt-BR','it','de']);assert(!software.aggregateRating&&!software.review,'Do not fabricate reviews');assert(!JSON.stringify(schema).includes('aggregateRating'),'Do not fabricate ratings');
  if(route.kind==='insights'){const insights=softwareNodes.find(n=>n.name==='PerioVox Insights');assert(insights,'Missing Insights entity');assert.equal(insights.applicationCategory,'BusinessApplication');assert(!insights.offers,'Insights must not publish an offer');assert.notEqual(insights.creativeWorkStatus,'In development');assert(!/in development|en desarrollo/i.test(html));}
  if(route.kind==='home'){
   const insightsPath=route.lang==='es'?'/es/insights/':'/insights/';
   const header=html.match(/<header\b[\s\S]*?<\/header>/)?.[0]??'';
   const teaser=html.match(/<section[^>]*id="insights"[^>]*>[\s\S]*?<\/section>/)?.[0]??'';
   assert(header.includes(`href="${insightsPath}"`),'Missing Insights menu link');
   assert(teaser.includes(`href="${insightsPath}"`),'Missing Insights teaser link');
   // Before hydration, visitors may already have reduced motion enabled.
   assert(html.includes('class="chart-story-reduced"'), 'Render the completed chart until motion preferences are known');
   assert(!/<video\b[^>]*\bautoplay\b/i.test(html), 'Wait for motion preferences before starting video');
   assert(html.includes('id="words" aria-live="polite"'), 'Start voice examples in manual mode');
   const languages=html.match(/<section[^>]*id="languages"[^>]*>([\s\S]*?)<\/section>/)?.[1]??'';
   const copy=text(languages);
   assert(copy.includes(route.lang==='es'?'Dicta en 99 idiomas':'Dictate in 99 languages'), copy);
   assert(copy.includes(route.lang==='es'?'La app está disponible en seis idiomas':'The app is available in six languages'), copy);
   assert.deepEqual([...languages.matchAll(/<span lang="([^"]+)"/g)].map(m=>m[1]),software.inLanguage);
   assert.deepEqual(nodes.find(node=>node['@type']==='WebSite').inLanguage,['es','en']);
  }
  const publisher=software.publisher;assert.equal(publisher['@id'],'https://noviknexus.com/#organization');
  if(route.kind==='home'){assert(nodes.some(n=>n['@type']==='Organization'&&String(n['@id']).endsWith('#brand')));assert(nodes.some(n=>n['@type']==='WebSite'&&n.name==='PerioVox'&&n.url===origin+'/'));}
  const org=nodes.find(n=>n['@type']==='Organization'&&String(n['@id']).endsWith('#brand'));
  const novik=nodes.find(n=>n['@type']==='Organization'&&n['@id']==='https://noviknexus.com/#organization');
  assert.equal(org.name,'PerioVox');assert.equal(org.legalName,'Novik Nexus S.L.');assert.equal(org.parentOrganization['@id'],'https://noviknexus.com/#organization');assert.equal(org.parentOrganization.name,'Novik Nexus S.L.');assert.equal(org.parentOrganization.url,'https://noviknexus.com');
  assert.equal(novik.name,'Novik Nexus SL');assert.equal(novik.legalName,'Novik Nexus S.L.');assert.equal(novik.url,'https://noviknexus.com/');
  const creditHref=route.lang==='es'?'https://noviknexus.com/es/':'https://noviknexus.com/';
  const creditText=route.lang==='es'?'Desarrollado por Novik Nexus SL':'Developed by Novik Nexus SL';
  assert(html.includes(`<a class="novik-credit" href="${creditHref}">${creditText}</a>`),`Missing Novik Nexus footer link: ${file}`);
  assert(!new RegExp(`<a[^>]*href="${creditHref}"[^>]*rel="[^"]*nofollow`).test(html),`Novik Nexus footer link must stay crawlable: ${file}`);
  assert.equal(org.founder.name,'Vicente Ferrer Pérez');assert.equal(org.founder.honorificPrefix,'Prof. Dr.');assert.equal(org.founder.jobTitle,route.lang==='es'?'Odontólogo':'Dentist');assert.equal(org.founder.worksFor.name,'Clínica Ferrer');assert.equal(org.founder.worksFor.url,'https://clinicaferrer.com');
  assert.deepEqual(org.sameAs,['https://facebook.com/periovox','https://www.instagram.com/periovox.ai','https://www.linkedin.com/company/periovox-ai/']);
  assert(!html.includes('PerioVoxAI')&&!html.includes('PerioVox 2.0')&&!html.includes('v2.0')&&!html.includes('v2-0'),`Old brand in ${file}`);
  assert(!html.includes('hero-poster.png')&&!html.includes('periodontogram-final.png')&&!html.includes('report-1-en.png'),`Unoptimized image reference: ${file}`);
  const faq=nodes.find(n=>n['@type']==='FAQPage');if(faq)for(const q of faq.mainEntity){assert(text(html).includes(q.name),`FAQ question absent: ${file}`);assert(text(html).includes(q.acceptedAnswer.text),`FAQ answer absent: ${file}`)}
  if(route.guide){assert(nodes.some(n=>n['@type']==='Article'));assert(nodes.some(n=>n['@type']==='BreadcrumbList'))}
  const anchors=[...html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>/g)].map(m=>decode(m[1]));const targets=[];
  for(const href of anchors){
   if(!href.startsWith('/')&&!href.startsWith('#')&&!href.startsWith(origin))continue;
   const url=new URL(href,expected.url);if(url.origin!==origin)continue;
   if(url.pathname===route.path&&url.hash){assert(html.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`),`Broken anchor ${href}: ${file}`)}
   const page=siteRoutes.find(r=>r.path===url.pathname);
   if(page){targets.push(page.path);if(url.hash){const targetHtml=await readFile(`dist${page.path}index.html`,'utf8');assert(targetHtml.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`),`Broken cross-page anchor: ${href}`)}}
   else if(url.pathname!=='/'&&url.pathname!=='/journal/admin/'&&!/^\/(es\/)?journal\/.+/.test(url.pathname)){await access('dist'+url.pathname)}
  }
  linked.set(route.path,targets);languages.set(route.path,alternates);
  for(const match of html.matchAll(/<(?:img|video|script|link)\b[^>]+>/g)){
   const a=attrs(match[0]);const asset=a.src??(a.rel==='stylesheet'||a.rel==='preload'||a.rel==='modulepreload'?a.href:undefined);
   if(asset?.startsWith('/'))await access('dist'+new URL(asset,origin).pathname);
   if(match[0].startsWith('<img')){assert('alt'in a,`Image alt missing: ${file}`);assert(a.width&&a.height,`Image dimensions missing: ${file}`)}
  }
  const styles=links.filter(l=>l.rel==='stylesheet');assert(styles.length>=2,`Missing SSR styles: ${file}`);
  if(route.kind!=='home')assert(!links.some(l=>l.rel==='modulepreload'&&/\/App-/.test(l.href)),'Guides must not preload motion/video bundle');
  const words=text(html).split(/\s+/).length;if(route.guide)assert(words>=450,`Guide too short: ${file}`);
  if(route.kind==='home'){assert(html.includes('/media/comparativa-3.webp'));assert(html.includes('/media/comparativa-4.webp'));assert(html.includes('/media/conversation-loop.mp4'));assert(html.includes('data-conversion="start_free"'))}
  results.push({path:route.path,language:route.lang,title,titleLength:title.length,descriptionLength:description.length,words,h1:text(h1[0][1]),canonical:expected.url,status:'pass'});
 }
 for(const route of siteRoutes){assert(siteRoutes.some(r=>r.path===route.alternate&&r.alternate===route.path),`Nonreciprocal translation: ${route.path}`)}
 const seen=new Set();function crawl(path){if(seen.has(path))return;seen.add(path);for(const target of linked.get(path)??[])crawl(target)}crawl('/');assert.equal(seen.size,siteRoutes.length,'Orphan pages');
 const legal=['/terms-of-use.html','/privacy-notice.html','/cookie-policy.html'];
 const sitemap=await readFile('dist/sitemap.xml','utf8');const urls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);assert.deepEqual(new Set(urls),new Set(siteRoutes.map(r=>origin+r.path)));
 const latestAllowed=new Date(Date.now()+24*60*60*1000).toISOString().slice(0,10);
 for(const date of sitemap.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)){assert(/^\d{4}-\d{2}-\d{2}$/.test(date[1]),date[1]);assert(date[1]<=latestAllowed,date[1])}
 for(const path of legal){const html=await readFile('dist'+path,'utf8');const h1=[...html.matchAll(/<h1\b/g)];assert.equal(h1.length,1,path);assert(html.includes(`<link rel="canonical" href="${origin}${path}">`),path);assert(html.includes('name="description"'),path);assert(!html.includes('PerioVoxAI'),path);assert(html.includes('Novik Nexus S.L.'),path);assert(html.includes('class="legal-title"'),path);assert(html.includes('<a href="https://noviknexus.com/">Developed by Novik Nexus SL</a>'),path);assert(html.includes('<a href="https://noviknexus.com/es/" lang="es">Desarrollado por Novik Nexus SL</a>'),path);assert(!sitemap.includes(`<loc>${origin}${path}</loc>`),`Legal page must stay out of the sitemap: ${path}`)}
 const robots=await readFile('dist/robots.txt','utf8');assert(robots.includes('Allow: /'));assert(robots.includes('Sitemap: '+origin+'/sitemap.xml'));
 const llms=await readFile('dist/llms.txt','utf8');for(const route of siteRoutes)assert(llms.includes(origin+route.path));
 assert(llms.includes('https://noviknexus.com'));assert(llms.includes('Novik Nexus S.L.'));assert(llms.includes('## Journal articles'));
 assert(llms.includes('coming soon'),'Orca must stay coming soon in llms.txt');
 assert([...llms.matchAll(/https:\/\/periovox\.ai\/(?:es\/)?journal\/[a-z0-9-]+\//g)].length>=8,'Journal articles missing from llms.txt');
 const full=await readFile('dist/llms-full.txt','utf8');
 for(const route of siteRoutes)assert(full.includes(origin+route.path),`llms-full.txt missing ${route.path}`);
 assert(full.includes('Novik Nexus S.L.'));assert(full.includes('## Journal articles'));assert(full.includes('coming soon'));
 assert([...full.matchAll(/https:\/\/periovox\.ai\/(?:es\/)?journal\/[a-z0-9-]+\//g)].length>=8,'Journal articles missing from llms-full.txt');
 assert(robots.includes('Allow: /llms.txt'));assert(robots.includes('Allow: /llms-full.txt'));assert(!/Disallow:\s*\/llms/i.test(robots));
 const config=JSON.parse(await readFile('vercel.json','utf8'));
 assert(!JSON.stringify(config.redirects).includes('accept-language'),'Accept-Language must not redirect the homepage');
 assert(config.redirects.some(rule=>rule.source==='/'&&rule.destination==='/es/'&&rule.has?.some(item=>item.type==='cookie'&&item.key==='pv_web_language')),'An explicit Spanish choice still opens /es/');
 assert(config.redirects.some(rule=>rule.source==='/journal'&&rule.destination==='/journal/'&&rule.permanent===true),'Missing /journal trailing-slash redirect');
 assert(config.redirects.some(rule=>rule.source==='/es/journal'&&rule.destination==='/es/journal/'&&rule.permanent===true),'Missing /es/journal trailing-slash redirect');
 assert(config.rewrites.some(rule=>rule.source==='/journal/'&&String(rule.destination).includes('/api/journal-public')),'Public Journal pages must use the Vercel proxy');
 assert(config.rewrites.some(rule=>rule.source==='/sitemap-journal.xml'&&String(rule.destination).includes('/api/journal-public')),'Journal sitemap must use the Vercel proxy');
 assert(config.rewrites.some(rule=>rule.source==='/journal/admin/'&&String(rule.destination).includes('journal-backend.periovox.ai')),'Journal admin must stay on the origin');
 const noindex=config.headers.filter(rule=>rule.headers.some(header=>header.key.toLowerCase()==='x-robots-tag'&&/noindex/i.test(header.value)));
 const broad=noindex.filter(rule=>rule.source==='/(.*)'||rule.source==='/:path*');
 assert.equal(broad.length,1,'Exactly one host-scoped noindex rule');
 assert.deepEqual(broad[0].has,[{type:'host',value:{neq:'periovox.ai'}}]);
 const previewNoindex=host=>broad[0].has.every(item=>item.type==='host'&&item.value?.neq!==undefined&&host!==item.value.neq);
 assert.equal(previewNoindex('periovox.ai'),false,'Production host must stay indexable');
 for(const host of ['www.periovox.ai','perio-vox-web-new.vercel.app','perio-vox-web-new-git-seo.vercel.app','preview.example.com'])assert.equal(previewNoindex(host),true,host);
 assert((await stat('dist/favicon.png')).size<8192,'favicon.png is still too large');
 for(const file of ['/favicon.ico','/favicon-32.png','/favicon-48.png','/apple-touch-icon.png','/media/og-home.jpg','/media/og-periodontal-chart.jpg'])await access('dist'+file);
 const missing=await readFile('dist/404.html','utf8');assert(missing.includes('noindex,follow'));
 await writeFile('review/seo-validation.json',JSON.stringify({checkedAt:new Date().toISOString(),pages:results,reachablePages:seen.size,checks:['unique metadata','one H1','static content','canonical URLs','reciprocal hreflang','valid JSON-LD and truthful free offer','visible FAQ consistency','internal links and anchors','no orphan pages','asset files and dimensions','SSR styles','guide bundle separation','sitemap coverage','robots.txt','supplementary llms.txt','404 noindex'],browserVisualVerification:'not performed: browser control previously blocked'},null,2)+'\n');
 console.log(`SEO checks passed: ${results.length} pages, ${seen.size} reachable, no broken internal links or assets.`);
 console.table(results.map(({path,titleLength,descriptionLength,words,status})=>({path,titleLength,descriptionLength,words,status})));
}finally{await server.close()}
