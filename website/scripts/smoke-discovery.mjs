import {cpSync,existsSync,mkdtempSync,mkdirSync,readFileSync,symlinkSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {basename,join,resolve} from 'node:path';
import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';

// Disposable copy: original sources and learner records are not modified or read.
const project=resolve('..'), scratch=mkdtempSync(join(tmpdir(),'axiomvera-discovery-'));
for(const name of ['AGENTS.md','CONTRIBUTING.md','assets','framework','integrations','packages','prompts','schemas','website']){
  const skip=new Set(['node_modules','dist','.astro','test-results','playwright-report','.taste-skill']);
  cpSync(resolve(project,name),join(scratch,name),{recursive:true,filter:f=>!skip.has(basename(f))});
}
const web=join(scratch,'website');
symlinkSync(resolve('node_modules'),join(web,'node_modules'),'dir');
mkdirSync(join(scratch,'academy'));
writeFileSync(join(scratch,'academy','SESSION_HANDOFF.md'),'PRIVATE_SYNTHETIC_ACADEMY_SENTINEL');
const demo=join(scratch,'packages','fixture-demo');
cpSync(join(scratch,'packages','_template'),demo,{recursive:true});
const manifest=join(demo,'package.yaml');
const original=readFileSync(manifest,'utf8').replace('id: replace-me','id: fixture-demo').replace('Replace with package title','Fixture Demo');
writeFileSync(manifest,original);
writeFileSync(join(demo,'README.md'),'# Fixture Demo\n\n## Planned learning\n\nSynthetic content only.\n');
const run=()=>spawnSync(process.execPath,[join(web,'node_modules/astro/bin/astro.mjs'),'build'],{cwd:web,encoding:'utf8',env:{...process.env,ASTRO_TELEMETRY_DISABLED:'1'}});
const ok=run();assert.equal(ok.status,0,ok.stderr+ok.stdout);
const dist=join(web,'dist');
assert.ok(readFileSync(join(dist,'packages/index.html'),'utf8').includes('Fixture Demo'));
assert.ok(readFileSync(join(dist,'packages/fixture-demo/index.html'),'utf8').includes('Synthetic content only.'));
assert.ok(!existsSync(join(dist,'media','fixture-demo','hero.svg')), 'undeclared artwork was published');
assert.ok(!existsSync(join(dist,'academy')), 'private learner path was published');
assert.ok(!readFileSync(join(dist,'index.html'),'utf8').includes('PRIVATE_SYNTHETIC_ACADEMY_SENTINEL'));
writeFileSync(manifest,original.replace('scenario: PROJECT_SCENARIO.md','scenario: NOT_FOUND.md'));
const bad=run();assert.notEqual(bad.status,0);assert.match(bad.stderr+bad.stdout,/Package fixture-demo:[\s\S]*NOT_FOUND\.md/);
console.log('Discovery smoke: valid package discovers/routes; declared-only art; academy not built; missing entrypoint blocks build.');
