// Run from the repository root: node --experimental-strip-types docs/validation/benchmark-v1/prepare.mjs /absolute/private/trial-dir
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { join, resolve } from 'node:path';
import { parse } from '../../../website/node_modules/yaml/dist/index.js';
import { bootstrap, configure, defaults } from '../../../website/src/lib/builder.ts';
const out=resolve(process.argv[2]??'');
if(!process.argv[2] || out.startsWith(process.cwd()+'/') || out===process.cwd())throw Error('Use an absolute trial directory outside the repo.');
const read=(p)=>readFileSync(p,'utf8');
const base='docs/validation/benchmark-v1/';
const profiles=JSON.parse(read(base+'profiles.json'));
const spec=read(base+'SPEC.md');
const section=(name)=>spec.split(`## ${name}`)[1].split('\n## ')[0].split('\n').filter(l=>l.startsWith('> ')).map(l=>l.slice(2)).join('\n');
const control=section('Control (standalone user prompt)');
const common=section('Common user continuation (both arms)');
const offer=parse(read('packages/aether/package.yaml'));
mkdirSync(join(out,'inputs'),{recursive:true});
mkdirSync(join(out,'artifacts'),{recursive:true});
copyFileSync(base+'SOURCES.md',join(out,'SOURCES.md'));
for(const [file,exe,args] of [
 ['go.txt','go',['version']],['python.txt','python3',['--version']],['sqlite.txt','sqlite3',['--version']],
]){
 try {writeFileSync(join(out,file),execFileSync(exe,args,{encoding:'utf8'}));} catch {writeFileSync(join(out,file),`${exe} unavailable; fallback to SOURCES.md\n`);}
}
function append(file,exe,args){try{writeFileSync(join(out,file),`\n--- ${exe} ${args.join(' ')} ---\n`+execFileSync(exe,args,{encoding:'utf8'}),{flag:'a'});}catch{}}
for(const item of ['context.Context','net/http.Client','database/sql.Tx','testing.T.Run','strconv.Atoi'])append('go.txt','go',['doc',item]);
for(const item of ['statistics','tokenize','ast','dis','sqlite3'])append('python.txt','python3',['-I','-m','pydoc',item]);
const mapping=[];
for(const p of profiles){
 const data={...defaults([offer],p.package),experience:p.experience,skills:p.skills,domains:p.domain,depth:p.depth,time:p.time,lab:p.lab,access:'local',environment:p.constraints,scenario:p.package?'package':'own',scenario_notes:p.scenario};
 writeFileSync(join(out,'inputs',`${p.id}.json`), JSON.stringify(configure(data,[offer]),null,2));
 const continuation=`${common}\n\nConfirmed learner brief:\n${JSON.stringify(p,null,2)}\n\nMy offline readings are in ${out}/SOURCES.md, with matched raw and local text files beside it when available.`;
 for(const [arm,prompt] of [['control',control],['axiom',bootstrap(data,[offer])]]){
  const id=createHash('sha256').update(`benchmark-v1/${arm}/${p.id}`).digest('hex').slice(0,8);
  mapping.push({id,arm,profile:p.id});
  writeFileSync(join(out,'inputs',`${id}.txt`),`${prompt}\n\n${continuation}\n`);
 }
}
writeFileSync(join(out,'mapping.json'),JSON.stringify(mapping,null,2));
console.log(mapping.map(({id,arm,profile})=>`${arm} ${profile} ${id}`).join('\n'));
