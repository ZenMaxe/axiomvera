// Run from the repository root: node docs/validation/benchmark-v1/summarize.mjs
import { readFileSync } from 'node:fs';
const read=(file)=>readFileSync(new URL(file,import.meta.url),'utf8');
const names='DC CD PC SC PR AP AQ RV IS LP II AD LC US SF'.split(' ');
const map=JSON.parse(read('mapping.json'));
const scores=new Map();
for(const report of ['scores-1.md','scores-2.md']){
  for(const line of read(report).split('\n')){
    const [id,...criteria]=line.trim().replace(/^\||\|$/g,'').split('|').map(s=>s.trim().replaceAll('`',''));
    if(!/^[a-f0-9]{8}$/.test(id)||criteria.length!==names.length||criteria.some(x=>!['P','F','U','N'].includes(x)))continue;
    if(scores.has(id))throw Error(`Duplicate score: ${id}`);
    scores.set(id,criteria);
  }
}
if(map.length!==16 || scores.size!==map.length||map.some(row=>!scores.has(row.id)))throw Error('Missing or inconsistent scored artifacts');
const digits=(xs)=>['P','F','U','N'].map(x=>xs.filter(y=>y===x).length).join('/');
const totals={};
for(const arm of ['control','axiom'])totals[arm]=map.filter(row=>row.arm===arm).map(row=>scores.get(row.id));
console.log('Statuses are P/F/U/N. Evidence coverage, not learner performance.');
console.log('| Profile | Control | Axiomvera | Axiom P only | Control P only |');
console.log('| --- | ---: | ---: | --- | --- |');
for(const {profile,id} of map.filter(row=>row.arm==='control')){
  const a=scores.get(id), b=scores.get(map.find(row=>row.arm==='axiom'&&row.profile===profile).id);
  const only=(x,y)=>names.filter((_,i)=>x[i]==='P'&&y[i]!=='P').join(', ')||'—';
  console.log(`| ${profile} | ${digits(a)} | ${digits(b)} | ${only(b,a)} | ${only(a,b)} |`);
}
console.log('\n| Criterion | Control | Axiomvera |\n| --- | ---: | ---: |');
for(let i=0;i<names.length;i++)console.log(`| ${names[i]} | ${digits(totals.control.map(xs=>xs[i]))} | ${digits(totals.axiom.map(xs=>xs[i]))} |`);
for(const [arm,rows] of Object.entries(totals))console.log(`${arm}: ${digits(rows.flat())}; ${rows.filter(xs=>xs.every(x=>x==='P'||x==='N')).length}/${rows.length} all applicable criteria demonstrated`);
