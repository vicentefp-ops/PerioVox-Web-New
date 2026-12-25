import assert from 'node:assert/strict';
import {createServer} from 'vite';
const server=await createServer({server:{middlewareMode:true,hmr:false,ws:false},appType:'custom'});
try{
 const {getVoiceDemoFrame}=await server.ssrLoadModule('/src/InstitutionExperience.tsx');
 let index=0,elapsed=0,steps=0;const measured=[],teeth=new Set();
 do{
  const f=getVoiceDemoFrame(index);
  assert(f.duration>0);
  assert(f.record.depths.length===6);
  assert(f.record.depths.every(value=>Number.isInteger(value)&&value>=0));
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
}finally{await server.close()}
