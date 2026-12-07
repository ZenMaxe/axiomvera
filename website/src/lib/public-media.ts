import { SaxesParser } from 'saxes';

// Package SVGs are also directly navigable at their static URL. Treat them as data, not HTML.
const tags=new Set('svg title desc defs g path rect circle ellipse line polyline polygon text tspan linearGradient radialGradient stop pattern clipPath'.split(' '));
const attributes=new Set('xmlns id role aria-labelledby aria-describedby viewBox width height x y x1 y1 x2 y2 cx cy r rx ry fx fy d points transform fill fill-rule fill-opacity stroke stroke-width stroke-linecap stroke-linejoin stroke-dasharray stroke-opacity opacity font-family font-size font-weight letter-spacing text-anchor stop-color stop-opacity offset gradientUnits gradientTransform patternUnits patternTransform clip-path clip-rule'.split(' '));
export function validateSvg(svg:string){
  const parser=new SaxesParser({xmlns:true});
  let root=false;
  const unsafe=()=>{throw new Error('Unsupported or active SVG content');};
  parser.on('doctype',unsafe);
  parser.on('processinginstruction',unsafe);
  parser.on('opentag',node=>{
    if(!root){if(node.local!=='svg')unsafe();root=true;}
    if(node.prefix||node.uri!=='http://www.w3.org/2000/svg'||!tags.has(node.local))unsafe();
    for(const attr of Object.values(node.attributes)){
      if(attr.prefix||!attributes.has(attr.local))unsafe();
      if(attr.local==='xmlns'&&attr.value!=='http://www.w3.org/2000/svg')unsafe();
      if(/url\s*\(/i.test(attr.value)&&!(/^(fill|stroke|clip-path)$/.test(attr.local)&&/^url\(#[\w.-]+\)$/.test(attr.value)))unsafe();
    }
  });
  parser.write(svg).close();
  if(!root)unsafe();
}
