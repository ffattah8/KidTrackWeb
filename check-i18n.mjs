import { readFileSync, readdirSync } from 'node:fs';

const ar = JSON.parse(readFileSync('locales/ar.json', 'utf8'));
const en = JSON.parse(readFileSync('locales/en.json', 'utf8'));

function getNested(obj, path) {
  return path.split('.').reduce((acc, key) => (acc == null ? undefined : acc[key]), obj);
}

const htmlFiles = readdirSync('.').filter((f) => f.endsWith('.html'));
let missing = 0;
for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const keys = [...html.matchAll(/data-i18n="([^"]+)"/g)].map((m) => m[1]);
  for (const key of keys) {
    const inAr = getNested(ar, key);
    const inEn = getNested(en, key);
    if (inAr === undefined || inEn === undefined) {
      missing++;
      console.log(`MISSING  ${file}  key="${key}"  ar=${inAr === undefined ? 'MISSING' : 'ok'}  en=${inEn === undefined ? 'MISSING' : 'ok'}`);
    }
  }
}
console.log(missing === 0 ? '\nALL data-i18n KEYS RESOLVE IN BOTH LOCALES' : `\n${missing} MISSING KEY(S)`);
