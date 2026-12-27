// Titles for the articles published when this list was added. New sitemap URLs still appear; unknown ones use the live article title when available.
const known={
 'https://periovox.ai/es/journal/periovox-2-1-seis-idiomas/':'PerioVox 2.1 llega con seis idiomas en la app, revisiones y calendario',
 'https://periovox.ai/journal/periovox-2-1-six-app-languages/':'PerioVox 2.1 adds six app languages, recall and a calendar',
 'https://periovox.ai/es/journal/periovox-incorpora-el-protocolo-gbt-en-espana-tras-un-acuerdo-con-ems/':'PerioVox incorpora el protocolo GBT en España tras un acuerdo con EMS',
 'https://periovox.ai/journal/periovox-incorporates-gbt-protocol-spain-ems/':'PerioVox Incorporates the GBT Protocol in Spain Following an Agreement with EMS',
 'https://periovox.ai/es/journal/periovox-google-for-startups-cloud-program/':'PerioVox se incorpora al Google for Startups Cloud Program',
 'https://periovox.ai/journal/periovox-google-for-startups-cloud-program/':'PerioVox Joins the Google for Startups Cloud Program',
 'https://periovox.ai/es/journal/elegir-software-periodontograma-voz/':'Periodontograma por voz: 7 criterios para elegir software',
 'https://periovox.ai/journal/choosing-voice-periodontal-charting-software/':'Voice Periodontal Charting: 7 Criteria for Choosing Software',
 'https://periovox.ai/es/journal/por-que-periovox-por-que-ahora/':'Por qué PerioVox, por qué ahora',
 'https://periovox.ai/journal/why-periovox-why-now/':'Why PerioVox, Why Now'
};
export const fallbackJournalUrls=Object.keys(known);
async function articleTitle(url){
 if(known[url])return known[url];
 try{
  const response=await fetch(url,{headers:{'user-agent':'PerioVox-llms'},signal:AbortSignal.timeout(8000)});
  if(!response.ok)throw new Error('HTTP '+response.status);
  const html=await response.text();
  const h1=html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1]?.replace(/<[^>]+>/g,'').trim();
  if(h1)return h1;
 }catch{}
 const slug=url.split('/').filter(Boolean).pop()??url;
 return slug.replace(/-/g,' ');
}
async function lines(urls){return Promise.all(urls.map(async url=>`- [${await articleTitle(url)}](${url})`))}
export async function journalArticleLines(){
 try{
  const response=await fetch('https://periovox.ai/sitemap-journal.xml',{headers:{'user-agent':'PerioVox-llms'},signal:AbortSignal.timeout(12000)});
  if(!response.ok)throw new Error('HTTP '+response.status);
  const xml=await response.text();
  const urls=[...xml.matchAll(/<loc>\s*(https:\/\/periovox\.ai\/(?:es\/)?journal\/[a-z0-9-]+\/)\s*<\/loc>/g)].map(match=>match[1]);
  if(!urls.length)throw new Error('sitemap has no article URLs');
  return {source:'https://periovox.ai/sitemap-journal.xml',lines:await lines(urls)};
 }catch(error){
  console.warn('Journal sitemap unavailable; using the committed article list.',error instanceof Error?error.message:error);
  return {source:'fallback',lines:await lines(fallbackJournalUrls)};
 }
}
