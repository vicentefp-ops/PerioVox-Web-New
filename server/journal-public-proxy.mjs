import {applySearchSnippet,searchSnippets} from './journal-search-snippets.mjs';

export const JOURNAL_ORIGIN='https://journal-backend.periovox.ai';
// Hostinger's CDN returns 403 when it sees Googlebot/Bingbot from Vercel's IP.
// The proxy uses one neutral agent for every visitor, matching the existing snippet function.
export const PROXY_UA='PerioVox-journal-proxy';

const PUBLIC_PATH=/^\/(?:sitemap-journal\.xml|(?:es\/)?journal(?:\/.*)?|journal-media\/[a-f0-9-]+\.(?:png|jpg|webp)|journal-origin\/(?:assets|fonts|media)\/.+)$/;

export function journalProxyPath(url){
 const parsed=new URL(url,'https://periovox.ai');
 return parsed.searchParams.get('journalPath')||parsed.pathname;
}

export function originJournalPath(path){
 return path.startsWith('/journal-origin/')?path.slice('/journal-origin'.length):path;
}

export function isPublicJournalPath(path){
 if(!path||path.includes('..'))return false;
 if(path==='/journal/admin'||path.startsWith('/journal/admin/')||path==='/es/journal/admin'||path.startsWith('/es/journal/admin/'))return false;
 if(path.startsWith('/journal-origin/'))return /^\/(?:assets|fonts|media)\//.test(originJournalPath(path));
 return PUBLIC_PATH.test(path);
}

export function rewriteJournalHtml(html){
 return html
  .replaceAll(JOURNAL_ORIGIN+'/assets/','/journal-origin/assets/')
  .replaceAll(JOURNAL_ORIGIN+'/fonts/','/journal-origin/fonts/')
  .replaceAll(JOURNAL_ORIGIN+'/media/','/journal-origin/media/');
}

function snippetFor(path){
 const slug=path.match(/^\/journal\/([^/]+)\/?$/)?.[1];
 return slug?searchSnippets[slug]:undefined;
}

export async function proxyJournalRequest({path,method='GET'}){
 if(!isPublicJournalPath(path))return {status:404,headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'},body:'Not found'};
 const upstream=await fetch(JOURNAL_ORIGIN+originJournalPath(path),{method,headers:{accept:'*/*','user-agent':PROXY_UA},redirect:'manual'});
 const headers={};
 for(const key of ['content-type','cache-control','location','x-robots-tag','etag','last-modified']){
  const value=upstream.headers.get(key);if(value)headers[key]=value;
 }
 if(upstream.status>=300&&upstream.status<400){
  if(headers.location?.startsWith(JOURNAL_ORIGIN))headers.location=headers.location.slice(JOURNAL_ORIGIN.length)||'/';
  return {status:upstream.status,headers,body:''};
 }
 const type=upstream.headers.get('content-type')||'';
 if(type.includes('text/html')){
  let html=rewriteJournalHtml(await upstream.text());
  const snippet=snippetFor(path);
  if(snippet)html=applySearchSnippet(html,snippet);
  headers['content-type']='text/html; charset=utf-8';
  if(!headers['cache-control'])headers['cache-control']=upstream.ok?'no-cache':'no-store';
  if(!upstream.ok)headers['x-robots-tag']='noindex';
  return {status:upstream.status,headers,body:method==='HEAD'?'':html};
 }
 const buffer=Buffer.from(await upstream.arrayBuffer());
 return {status:upstream.status,headers,body:method==='HEAD'?Buffer.alloc(0):buffer};
}
