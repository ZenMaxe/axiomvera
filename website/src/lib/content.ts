import { readFileSync, readdirSync, lstatSync, realpathSync } from 'node:fs';
import { posix, resolve, sep } from 'node:path';
import { parse } from 'yaml';
import Ajv from 'ajv';
import { validateSvg } from './public-media';
import packageSchema from '../../../schemas/package-0.1.schema.json';
import { Marked, Renderer, type Tokens } from 'marked';
import { brand, path, source } from './site';

const root = realpathSync(resolve(process.cwd(), '..'));
const packagesDir = resolve(root, 'packages');
const validateManifest = new Ajv().compile(packageSchema);
const supportedImage = /\.(svg|png|jpe?g|webp)$/i;
const safeSegments = /^(?:[\w.-]+\/)*[\w.-]+$/;
const isRelative = (s: string) => safeSegments.test(s) && !s.split('/').some(v => v === '..' || v === '.');
const object = (val: unknown): Record<string, unknown> => {
  if (!val || typeof val !== 'object' || Array.isArray(val)) throw new Error('Expected mapping');
  return val as Record<string, unknown>;
};
const text = (val: unknown): string => {
  if (typeof val !== 'string' || !val.trim()) throw new Error('Expected nonempty text');
  return val.trim();
};
const list = (val: unknown) => {
  if (!Array.isArray(val) || !val.length) throw new Error('Expected nonempty list');
  return val.map(text);
};

function localFile(directory: string, value: unknown, extension: RegExp) {
  const name = text(value);
  if (!isRelative(name) || !extension.test(name)) throw new Error(`Invalid path: ${name}`);
  const full = resolve(directory, name);
  if (realpathSync(full) !== full || !full.startsWith(`${directory}${sep}`) || !lstatSync(full).isFile()) {
    throw new Error(`Unsafe path: ${name}`);
  }
  return name;
}


function loadPackage(id: string) {
  try {
    if (!/^[a-z][a-z0-9-]*$/.test(id) || id === 'brand') throw new Error('Invalid or reserved package id');
    const directory = resolve(packagesDir, id);
    const load = (name: string, ext: RegExp) => readFileSync(resolve(directory, localFile(directory, name, ext)), 'utf8');
    const m = object(parse(load('package.yaml', /\.yaml$/), { maxAliasCount: 0, uniqueKeys: true }));
    if (!validateManifest(m)) throw new Error(JSON.stringify(validateManifest.errors));
    if (m.id !== id) throw new Error('Package id must match its directory');
    const entries = object(m.entrypoints);
    const entrypoints = Object.fromEntries(['curriculum','scenario','prerequisites','mentor_guidelines'].map(k => [k, localFile(directory, entries[k], /\.md$/)]));
    const w = m.website === undefined ? {} : object(m.website);
    const assets: string[] = [];
    function approveArt(value:unknown) {
      const image=localFile(directory,value,supportedImage);
      if(!image.startsWith('assets/'))throw new Error('Website artwork must be in assets/');
      if(image.toLowerCase().endsWith('.svg'))validateSvg(readFileSync(resolve(directory,image),'utf8'));
      const name=image.slice(7); if(!assets.includes(name))assets.push(name);
      return path(`media/${id}/${name}`);
    }
    const art=(key:string)=>w[key]===undefined ? undefined : approveArt(w[key]);
    if(Array.isArray(w.assets))w.assets.forEach(approveArt);
    const color = (key: string, fallback: string) => {
      const v = w[key] ?? fallback;
      if (typeof v !== 'string' || !/^#[\da-f]{6}$/i.test(v)) throw new Error(`Invalid ${key} color`);
      return v;
    };
    const readme = load('README.md', /\.md$/);
    const curriculum = load(entrypoints.curriculum, /\.md$/);
    return { id, name:text(m.name), description:text(m.description), domains:list(m.domains), audience:list(m.target_audience),
      version:text(m.version), status:text(m.status), readme, curriculum, entrypoints, assets,
      website:{tagline:w.tagline === undefined ? undefined : text(w.tagline), accent:color('accent','#8B5CF6'),
        dark:color('accent_dark','#C2A8FF'), light:color('accent_light','#6330C5'),
        logo:art('logo'), hero:art('hero'), cover:art('cover'), curriculum:art('curriculum')},
    };
  } catch (e) { throw new Error(`Package ${id}: ${e instanceof Error ? e.message : e}`); }
}

export const packages = readdirSync(packagesDir, { withFileTypes:true })
  .filter(entry => entry.isDirectory() && !entry.name.startsWith('_') && !entry.name.startsWith('.'))
  .sort((a,b) => a.name.localeCompare(b.name)).map(entry => loadPackage(entry.name));
export type AcademyPackage = (typeof packages)[number];

export const coreDocs = {
  'core-contract':'AGENTS.md',
  'learning-methodology':'framework/LEARNING_METHODOLOGY.md',
  'academy-design':'framework/ACADEMY_DESIGN.md',
  'educational-quality':'framework/QUALITY_RUBRIC.md',
  environment:'framework/ENVIRONMENT_STRATEGY.md',
  integrations:'integrations/GENERIC_AI_AGENT.md',
  assessment:'framework/ASSESSMENT_PROTOCOL.md',
  'adaptive-learning':'framework/ADAPTIVE_LEARNING.md',
  continuity:'framework/SESSION_PROTOCOL.md',
  roles:'framework/AGENT_ROLES.md',
  safety:'framework/SAFETY.md',
  'package-authoring':'packages/AUTHORING.md',
  'package-presentation':'packages/PRESENTATION.md',
  'package-specification':'packages/PACKAGE_SPEC.md',
  bootstrap:'prompts/BOOTSTRAP.md',
  resume:'prompts/RESUME_SESSION.md',
  contributing:'CONTRIBUTING.md',
} as const;
export type CoreDoc = keyof typeof coreDocs;
export const descriptions = {
  'core-contract':'The tutor contract and boundaries shared by every academy.',
  'learning-methodology':'Learn through a cycle of building, breaking, reasoning and revising.',
  'academy-design':'Plan the complete educational journey before writing the first mission.',
  'educational-quality':'Review academy designs against evidence-backed educational criteria.',
  environment:'Choose a lab that demonstrates the required phenomenon within real constraints.',
  integrations:'Use Axiomvera with a chat, a file-aware agent or an authorized remote lab.',
  assessment:'What counts as evidence and when a mission can be verified.',
  'adaptive-learning':'Choose the next mission without mistaking familiarity for mastery.',
  continuity:'Restore a saved academy from repository state in a new session.',
  roles:'Separate teaching, laboratory support and learner implementation.',
  safety:'Keep experiments bounded and learning records private.',
  'package-authoring':'Design, validate and contribute an educational package.',
  'package-presentation':'Create original, accessible package artwork and landing pages.',
  'package-specification':'Manifest schema, entrypoints and package versioning.',
  bootstrap:'Initialize a custom or package-based academy with a mentor.',
  resume:'Switch sessions without restarting your curriculum.',
  contributing:'How to contribute documentation, fixes or packages.',
} satisfies Record<CoreDoc,string>;

export function document(id: CoreDoc) {
  const file = coreDocs[id];
  const raw = readFileSync(resolve(root, localFile(root,file,/\.md$/)), 'utf8');
  return { file, title:raw.match(/^# (.+)$/m)?.[1] ?? id, body:raw.replace(/^# .*\r?\n+/, ''), description:descriptions[id] };
}

const slug = (s: string) => s.toLowerCase().trim().replace(/[^\p{L}\p{N}\s_-]/gu,'').replace(/\s/g,'-');
const esc = (s: string) => s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
const mappedDocs = Object.entries(coreDocs) as [CoreDoc,string][];
const docPath = (slug: string) => ['contributing','package-authoring'].includes(slug) ? path(`${slug}/`) : path(`docs/${slug}/`);

export function markdown(input: string, file: string, pkg?: AcademyPackage) {
  const r = new Renderer();
  const counts = new Map<string,number>();
  const url = (href: string, isImage: boolean) => {
    if (/^#[\p{L}\p{N}_-]+$/u.test(href)) return href;
    if (/^https?:\/\//i.test(href)) return isImage ? undefined : href;
    const [target, fragment] = href.split('#',2);
    if (!target || target.startsWith('/') || /[%?\\:\s]/.test(target)) return undefined;
    if (fragment && !/^[\p{L}\p{N}_-]+$/u.test(fragment)) return undefined;
    const normalized = posix.normalize(posix.join(posix.dirname(file),target));
    if (!isRelative(normalized)) return undefined;
    const anchor = fragment ? `#${fragment}` : '';
    if (normalized === 'academy' || normalized.startsWith('academy/')) return isImage ? undefined : path('getting-started/');
    if (pkg && normalized.startsWith(`packages/${pkg.id}/assets/`)) {
      const name = normalized.slice(`packages/${pkg.id}/assets/`.length);
      return pkg.assets.includes(name) ? path(`media/${pkg.id}/${name}`) : undefined;
    }
    if (isImage) return undefined;
    const doc = mappedDocs.find(([,p])=>p===normalized);
    if (doc) return docPath(doc[0])+anchor;
    if (normalized === 'README.md') return path()+anchor;
    if (normalized === 'packages/INDEX.md') return path('packages/')+anchor;
    const pkgReadme = packages.find(p=>normalized===`packages/${p.id}/README.md`);
    if (pkgReadme) return path(`packages/${pkgReadme.id}/`)+anchor;
    return source(normalized)+anchor;
  };
  r.html = (token: Tokens.HTML | Tokens.Tag) => esc(token.text);
  r.heading = function (token: Tokens.Heading) {
    const name = slug(token.text);
    const count = counts.get(name) ?? 0; counts.set(name,count+1);
    return `<h${token.depth} id="${esc(name+(count ? '-'+count : ''))}">${this.parser.parseInline(token.tokens)}</h${token.depth}>\n`;
  };
  r.link = function (token: Tokens.Link) {
    const href=url(token.href,false), label=this.parser.parseInline(token.tokens);
    return href ? `<a href="${esc(href)}">${label}</a>` : label;
  };
  r.image = (token: Tokens.Image) => {
    const src=url(token.href,true);
    return src ? `<img loading="lazy" decoding="async" src="${esc(src)}" alt="${esc(token.text)}">` : esc(token.text);
  };
  return new Marked({ renderer:r }).parse(input, { async:false });
}

export function media() {
  const allowedBrand = ['logo-mark.svg','banner.svg','social-preview.png'];
  const brandDir = resolve(root,'assets/branding');
  return [...allowedBrand.map(asset => ({ route:`brand/${asset}`, full:resolve(brandDir,localFile(brandDir,asset,supportedImage)) })),
    ...packages.flatMap(pkg => pkg.assets.map(asset => ({ route:`${pkg.id}/${asset}`, full:resolve(packagesDir,pkg.id,'assets',asset) })))];
}

export const defaultShare = brand('social-preview.png');
