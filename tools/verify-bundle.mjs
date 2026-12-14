import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const manifest=JSON.parse(await readFile(resolve(root,'MANIFEST.json'),'utf8'));
let errors=0;
for(const f of manifest.files){try{const data=await readFile(resolve(root,f.path));if(data.length!==f.size||createHash('sha256').update(data).digest('hex')!==f.sha256)throw Error('size/hash mismatch');}catch(e){console.error(f.path+': '+e.message);errors++;}}
console.log(`Verified ${manifest.files.length} packaged files; failures: ${errors}`);
process.exitCode=errors?1:0;
