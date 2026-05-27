import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const repo = JSON.parse(fs.readFileSync(path.join(root, 'repo.json'), 'utf8'));

const index = {
  schemaVersion: 'kairo.repo-index.v1',
  repo: {
    id: repo.id,
    name: repo.name,
    description: repo.description,
    homepage: repo.homepage
  },
  generatedAt: new Date().toISOString(),
  sources: repo.sources
};

fs.writeFileSync(path.join(root, 'index.json'), JSON.stringify(index, null, 2) + '\n');
fs.writeFileSync(path.join(root, 'index.min.json'), JSON.stringify(index));
console.log('Built index.json and index.min.json');
