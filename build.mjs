import { cpSync, mkdirSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root=dirname(fileURLToPath(import.meta.url));
const dist=join(root,'dist');
mkdirSync(dist,{recursive:true});
cpSync(join(root,'prototype'),dist,{recursive:true});
const archive='orbis-developer-handoff.zip';
const assets=['app.js','video-devices.js','styles.css'];
if(existsSync(join(root,archive))) {cpSync(join(root,archive),join(dist,archive));assets.push(archive);}
let index=readFileSync(join(dist,'index.html'),'utf8');
for (const asset of assets) {
 const version=createHash('sha256').update(readFileSync(join(dist,asset))).digest('hex').slice(0,12);
 index=index.replaceAll(`"${asset}"`,`"${asset}?v=${version}"`);
}
writeFileSync(join(dist,'index.html'),index);
cpSync(join(root,'design'),join(dist,'design'),{recursive:true});
console.log('Static site built in dist/. No dependencies required.');
