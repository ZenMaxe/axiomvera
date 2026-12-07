import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync,readFileSync } from 'node:fs';
import Ajv from 'ajv';
import { parse } from 'yaml';
import { allInOne, bootstrap, configure, defaults, frameworkFiles, importConfiguration, setup, validate } from '../src/lib/builder.ts';
import { validateSvg } from '../src/lib/public-media.ts';

const file=(path)=>new URL(`../../${path}`,import.meta.url);
const read=(path)=>readFileSync(file(path),'utf8');
const manifest=parse(read('packages/aether/package.yaml'));
const offer={id:manifest.id,name:manifest.name,version:manifest.version,entrypoints:manifest.entrypoints};
const offers=[offer];
const check=new Ajv({strict:false}).compile(JSON.parse(read('schemas/academy-config-0.1.schema.json')));
const json=(value)=>JSON.stringify(value);
const profiles=[
 ['A experienced .NET / macOS', {experience:'experienced',skills:'.NET, SQL',mode:'package',package_id:'aether',scenario:'package',lab:'local',os:'macOS',depth:'deep systems understanding',technologies:'Go, Linux'}],
 ['B early-career backend / Windows', {experience:'beginner',mode:'adapt',package_id:'aether',scenario:'package',lab:'local',os:'Windows',gaps:'boundary testing'}],
 ['C advanced distributed / hybrid lab', {experience:'experienced',mode:'adapt',package_id:'aether',scenario:'adapt',scenario_notes:'Focus on consistent replay.',lab:'hybrid',remote:'Authorized disposable Linux VM',storage:'local'}],
 ['D compiler', {domains:'Compiler engineering',scenario:'own',scenario_notes:'Small expression language; parser, IR, optimization and runtime.'}],
 ['E database internals', {domains:'Database internals',gaps:'Indexing, concurrency and recovery'}],
 ['F frontend', {domains:'Frontend engineering',gaps:'Browser rendering and accessibility'}],
 ['G AI engineering', {domains:'AI engineering',gaps:'Dataset curation and local evaluation'}],
 ['H SRE', {domains:'SRE and platform engineering',gaps:'Bounded incident simulation and service observability'}],
 ['I embedded', {domains:'Embedded engineering',tools:'Microcontroller and simulator',budget:'No additional purchases'}],
 ['J defensive security', {domains:'Security engineering',gaps:'Threat modeling and authorized local defensive validation',network:'No external targets'}],
 ['K limited resources', {memory:'4 GB',budget:'No paid cloud',containers:'Unavailable',lab:'local'}],
 ['L remote lab, local Git', {lab:'remote',access:'remote',remote:'Authorized Linux lab',storage:'local'}],
 ['M chat only', {access:'chat',mentor:'ChatGPT',agent:'generic',storage:'remote'}],
];
for(const [name,patch] of profiles)test(`synthetic configuration: ${name}`,()=>{
  const data={...defaults(offers),...patch};
  const config=configure(data,offers);
  assert.ok(check(config),JSON.stringify(check.errors));
  assert.equal(config.initialization_status,'not_initialized');
  assert.equal(config.assessment.state,'not_assessed');
  assert.equal(config.repository.storage, data.storage);
  assert.equal(config.laboratory.strategy, data.lab);
  assert.deepEqual(configure(importConfiguration(json(config),offers),offers),config);
  const prompt=bootstrap(data,offers);
  assert.match(prompt,/ACADEMY_DESIGN_PIPELINE\.md/);
  assert.match(prompt,/DESIGN_CHECKPOINT\.md/);
  assert.match(prompt,/REFERENCE_VERIFICATION\.md/);
  assert.match(prompt,/do not initialize before design acceptance and separate write approval/i);
  for(const name of [...frameworkFiles,...setup(data.access,data.mentor,data.agent).docs]){
    assert.ok(prompt.includes(name));assert.ok(existsSync(file(name)),name);
  }
  if(config.academy.package){
    assert.deepEqual(config.academy.package,{id:'aether',version:offer.version});
    for(const name of ['package.yaml','README.md',...Object.values(offer.entrypoints)]){
      const p=`packages/aether/${name}`;assert.ok(prompt.includes(p));assert.ok(existsSync(file(p)),p);
    }
  } else assert.doesNotMatch(prompt,/Inspect packages\/aether/);
});
test('input validation, package preselection and access boundaries',()=>{
  assert.equal(defaults(offers,'aether').scenario,'package');
  assert.equal(defaults(offers,'unavailable').mode,'custom');
  const defaultsOnly=defaults(offers);
  assert.equal(validate({...defaultsOnly,language:' '},offers)?.field,'language');
  assert.equal(validate({...defaultsOnly,mode:'package'},offers,3)?.field,'package_id');
  assert.equal(validate({...defaultsOnly,scenario:'package'},offers)?.field,'scenario');
  assert.equal(validate({...defaultsOnly,scenario:'own'},offers)?.field,'scenario_notes');
  assert.equal(validate({...defaultsOnly,skills:'-----BEGIN OPENSSH PRIVATE KEY-----'},offers)?.field,'skills');
  assert.equal(configure({...defaultsOnly,remote:'Not applicable'},offers).laboratory.remote_availability,null);
  assert.match(setup('chat','ChatGPT','generic').instruction,/sanitized snapshot/);
  assert.match(setup('remote','generic','generic').instruction,/approved scope/);
});
test('reject malformed, unsupported, stale and pre-assessed imports',()=>{
  const c=configure(defaults(offers,'aether'),offers);
  assert.throws(()=>importConfiguration('{',offers),/valid Axiomvera/);
  assert.throws(()=>importConfiguration('x'.repeat(65_537),offers),/64 KiB/);
  assert.throws(()=>importConfiguration(json({...c, schema_version:'99'}),offers),/Unsupported/);
  assert.throws(()=>importConfiguration(json({...c, initialization_status:'initialized'}),offers),/planning configuration/);
  assert.throws(()=>importConfiguration(json({...c, learner:{...c.learner,skills:{}}}),offers),/learner.skills/);
  assert.throws(()=>importConfiguration(json(c),[]),/package version is not available/);
});
test('package manifest schema matches Aether and scaffold; rejects incompatible metadata',()=>{
  const schema = new Ajv().compile(JSON.parse(read('schemas/package-0.1.schema.json')));
  assert.ok(schema(manifest),JSON.stringify(schema.errors));
  assert.ok(schema(parse(read('packages/_template/package.yaml'))),JSON.stringify(schema.errors));
  assert.equal(schema({...manifest,framework_compatibility:'99'}),false);
  assert.equal(schema({...manifest,version:'00.1.0'}),false);
  assert.equal(schema({...manifest,website:{logo:'https://example.invalid/icon.svg'}}),false);
});
test('SVG publishing permits local geometry only',()=>{
  const svg=(child)=>`<svg xmlns="http://www.w3.org/2000/svg">${child}</svg>`;
  assert.doesNotThrow(()=>validateSvg(read('packages/aether/assets/hero.svg')));
  assert.throws(()=>validateSvg(svg('<g style="display:none"/>')),/Unsupported/);
  assert.throws(()=>validateSvg(svg('<image href="external.png"/>')),/Unsupported/);
  assert.throws(()=>validateSvg(svg('<path fill="url(https://example.invalid)"/>')),/Unsupported/);
});

test('all-in-one prompt makes a private copy before the full bootstrap',()=>{
  const answers=defaults(offers);
  const prompt=allInOne(answers,offers);
  assert.match(prompt,/gh repo create <name> --private --template ZenMaxe\/axiomvera --clone/);
  assert.ok(prompt.endsWith(bootstrap(answers,offers)));
});
