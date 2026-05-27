import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const yamlPath = path.join(root, 'sources', 'mangago.me.yaml');
const jsonPath = path.join(root, 'sources', 'mangago.me.json');

// This lightweight normalizer intentionally avoids external dependencies.
// It preserves the existing JSON file if present, and validates the minimum fields.
const yaml = fs.readFileSync(yamlPath, 'utf8');
const existing = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));

const requiredPairs = [
  ['schemaVersion', 'kairo.source.v1'],
  ['id', 'mangago.me'],
  ['name', 'Mangago'],
  ['baseUrl', 'https://mangago.me']
];

for (const [key, expected] of requiredPairs) {
  if (!yaml.includes(`${key}: ${expected}`)) {
    throw new Error(`YAML definition is missing ${key}: ${expected}`);
  }
  if (existing[key] !== expected) {
    throw new Error(`JSON definition is missing ${key}: ${expected}`);
  }
}

fs.writeFileSync(jsonPath, JSON.stringify(existing, null, 2) + '\n');
console.log('Normalized source JSON:', path.relative(root, jsonPath));
