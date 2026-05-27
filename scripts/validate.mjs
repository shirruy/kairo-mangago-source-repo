import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const requiredFiles = [
  'repo.json',
  'index.json',
  'index.min.json',
  'sources/mangago.me.yaml',
  'sources/mangago.me.json',
  'schemas/kairo-source.schema.json'
];

for (const file of requiredFiles) {
  if (!fs.existsSync(path.join(root, file))) {
    throw new Error(`Missing required file: ${file}`);
  }
}

const repo = JSON.parse(fs.readFileSync(path.join(root, 'repo.json'), 'utf8'));
const index = JSON.parse(fs.readFileSync(path.join(root, 'index.json'), 'utf8'));
const min = JSON.parse(fs.readFileSync(path.join(root, 'index.min.json'), 'utf8'));
const source = JSON.parse(fs.readFileSync(path.join(root, 'sources/mangago.me.json'), 'utf8'));

if (repo.schemaVersion !== 'kairo.repo.v1') throw new Error('Invalid repo schemaVersion');
if (index.schemaVersion !== 'kairo.repo-index.v1') throw new Error('Invalid index schemaVersion');
if (min.schemaVersion !== 'kairo.repo-index.v1') throw new Error('Invalid min index schemaVersion');
if (!Array.isArray(index.sources) || index.sources.length !== 1) throw new Error('Expected one source in index.json');
if (source.schemaVersion !== 'kairo.source.v1') throw new Error('Invalid source schemaVersion');
if (source.id !== 'mangago.me') throw new Error('Invalid source id');
if (source.baseUrl !== 'https://mangago.me') throw new Error('Invalid baseUrl');

const caps = source.capabilities ?? {};
for (const cap of ['search', 'mangaDetails', 'chapterList', 'pageList']) {
  if (caps[cap] !== true) throw new Error(`Capability must be enabled: ${cap}`);
}

const indexSource = index.sources[0];
if (!indexSource.enabled) throw new Error('Source must be enabled so Kairo discovery can show it');
if (indexSource.status !== 'experimental') throw new Error('Source status should remain experimental until selectors are verified');

console.log('Validation passed. Kairo should discover source:', indexSource.name);
