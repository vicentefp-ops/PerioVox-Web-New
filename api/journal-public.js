import {journalProxyPath,proxyJournalRequest} from '../server/journal-public-proxy.mjs';

export default async function handler(req,res){
 if(!['GET','HEAD'].includes(req.method||'GET')){res.writeHead(405,{Allow:'GET, HEAD'});res.end();return}
 const path=journalProxyPath(req.url||'/');
 try{
  const result=await proxyJournalRequest({path,method:req.method||'GET'});
  res.writeHead(result.status,result.headers);
  res.end(result.body);
 }catch{
  res.writeHead(502,{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'});
  res.end('Journal origin unavailable.');
 }
}
