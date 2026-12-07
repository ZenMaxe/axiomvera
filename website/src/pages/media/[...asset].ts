import { readFileSync } from 'node:fs';
import { extname } from 'node:path';
import type { APIRoute, GetStaticPaths } from 'astro';
import { media } from '../../lib/content';
const types: Record<string,string>={'.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp'};
export const getStaticPaths: GetStaticPaths = () => media().map(({route,full})=>({params:{asset:route},props:{full}}));
export const GET: APIRoute = ({props}) => new Response(new Uint8Array(readFileSync(props.full)),{headers:{'Content-Type':types[extname(props.full).toLowerCase()]}});
