// Check that messages/uk.json and messages/en.json have the same keys
// and no empty string values.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const files = { uk: 'messages/uk.json', en: 'messages/en.json' };

// Flatten nested objects into dot-separated leaf paths.
// Arrays and other non-object values are leaves.
function flatten(value, prefix = '', out = new Map()) {
  if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
    for (const [key, child] of Object.entries(value)) {
      flatten(child, prefix ? `${prefix}.${key}` : key, out);
    }
  } else {
    out.set(prefix, value);
  }
  return out;
}

function load(relPath) {
  return flatten(JSON.parse(readFileSync(join(root, relPath), 'utf8')));
}

const uk = load(files.uk);
const en = load(files.en);

const missingInEn = [...uk.keys()].filter((k) => !en.has(k));
const missingInUk = [...en.keys()].filter((k) => !uk.has(k));
const emptyValues = [];
for (const [name, map] of [['uk', uk], ['en', en]]) {
  for (const [key, value] of map) {
    if (value === '') emptyValues.push(`${name}: ${key}`);
  }
}

let failed = false;

if (missingInEn.length) {
  failed = true;
  console.log(`Keys in uk but missing in en (${missingInEn.length}):`);
  for (const k of missingInEn) console.log(`  - ${k}`);
}

if (missingInUk.length) {
  failed = true;
  console.log(`Keys in en but missing in uk (${missingInUk.length}):`);
  for (const k of missingInUk) console.log(`  - ${k}`);
}

if (emptyValues.length) {
  failed = true;
  console.log(`Empty string values (${emptyValues.length}):`);
  for (const k of emptyValues) console.log(`  - ${k}`);
}

if (failed) {
  console.log('i18n check failed');
  process.exit(1);
}

console.log(`i18n OK: ${uk.size} keys`);
