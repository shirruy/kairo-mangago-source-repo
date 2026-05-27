import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

test('repo index exposes Mangago as enabled experimental source', () => {
  const index = JSON.parse(fs.readFileSync(path.join(root, 'index.json'), 'utf8'));
  assert.equal(index.schemaVersion, 'kairo.repo-index.v1');
  assert.equal(index.sources.length, 1);
  assert.equal(index.sources[0].id, 'mangago.me');
  assert.equal(index.sources[0].enabled, true);
  assert.equal(index.sources[0].status, 'experimental');
});

test('source definition has required capabilities and no bypass flags', () => {
  const source = JSON.parse(fs.readFileSync(path.join(root, 'sources/mangago.me.json'), 'utf8'));
  assert.equal(source.capabilities.search, true);
  assert.equal(source.capabilities.mangaDetails, true);
  assert.equal(source.capabilities.chapterList, true);
  assert.equal(source.capabilities.pageList, true);
  assert.equal(source.safety.noBypass, true);
  assert.equal(source.safety.noMassDownload, true);
});

test('sample fixture documents selector verification workflow', () => {
  const html = fs.readFileSync(path.join(root, 'fixtures/mangago.me', 'search.sample.html'), 'utf8');
  assert.match(html, /data-kairo-fixture="search"/);
  assert.match(html, /Replace this fixture/);
});
