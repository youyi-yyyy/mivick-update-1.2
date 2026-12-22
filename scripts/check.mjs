import { readdir, readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const errors = [];
const pages = [];
async function walk(folder) {
  for (const item of await readdir(folder,{withFileTypes:true})) {
    if (item.name.startsWith('.') || ['scripts','node_modules'].includes(item.name)) continue;
    const target = path.join(folder,item.name);
    if(item.isDirectory()) await walk(target);
    else if(item.name.endsWith('.html')) pages.push(target);
  }
}
await walk(root);
const htmlByFile = new Map(await Promise.all(pages.map(async file=>[file,await readFile(file,'utf8')])));
let checkedLinks=0;
for (const [file,html] of htmlByFile) {
  const label = path.relative(root,file);
  const redirect = html.includes('http-equiv="refresh"');
  if(!html.includes('<html lang="en">')) errors.push(`${label}: missing page language`);
  if(!html.includes('<title>') || !html.includes('name="viewport"')) errors.push(`${label}: missing title or viewport`);
  if(!redirect) {
    if((html.match(/<h1[ >]/g)||[]).length!==1) errors.push(`${label}: expected one h1`);
    if(!html.includes('name="description"') || !html.includes('rel="canonical"')) errors.push(`${label}: missing metadata`);
    if(!html.includes('id="main-content"')) errors.push(`${label}: missing main landmark`);
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match=>match[1]);
    if(new Set(ids).size!==ids.length) errors.push(`${label}: duplicate IDs`);
    for(const image of html.matchAll(/<img\b[^>]*>/g)) if(!/\balt="/.test(image[0])) errors.push(`${label}: image without alt`);
    for(const field of html.matchAll(/<(?:input|textarea|select)\b[^>]*\bid="([^"]+)"/g)) if(!html.includes(`for="${field[1]}"`)) errors.push(`${label}: missing label for ${field[1]}`);
  }
  for(const [,raw] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    if(!raw.startsWith('/') && !raw.startsWith('#')) continue;
    const url = new URL(raw,`https://mivick.com/${path.relative(root,file).replaceAll('\\','/')}`);
    let target = path.resolve(root,'.'+decodeURIComponent(url.pathname));
    try {if((await stat(target)).isDirectory()) target=path.join(target,'index.html'); await stat(target);} catch {errors.push(`${label}: missing ${raw}`);continue;}
    if(url.hash && target.endsWith('.html')) {
      const content = htmlByFile.get(target) || await readFile(target,'utf8');
      const hash=decodeURIComponent(url.hash.slice(1));
      if(!content.includes(`id="${hash}"`)) errors.push(`${label}: missing anchor ${raw}`);
    }
    checkedLinks++;
  }
}
const home=await readFile(path.join(root,'index.html'),'utf8');
const prices=await readFile(path.join(root,'pricing/index.html'),'utf8');
for(const value of ['$500','$50','$1,000','$100','$5,000']) if(!prices.includes(value)) errors.push(`pricing: missing ${value}`);
if(!home.includes('small service businesses')) errors.push('Home: missing customer positioning');
const contact=await readFile(path.join(root,'contact/index.html'),'utf8');
if(!contact.includes('mailto:alinoor@mivick.com') || !contact.includes('data-copy-draft')) errors.push('Contact: missing fallback');
if(errors.length) {console.error(errors.join('\n')); process.exitCode=1;}
else console.log(`PASS: ${pages.length} HTML files; ${checkedLinks} local links/assets and anchors; metadata, labels, pricing, and contact fallbacks.`);
