# Kairo Importer Notes for Mangago Discovery

Use this when the Kairo extension manager fails to show Mangago after adding the repository.

## Expected discovery flow

1. Admin adds repository URL.
2. Kairo fetches `index.min.json`.
3. Kairo validates `schemaVersion === "kairo.repo-index.v1"`.
4. Kairo loops through `sources`.
5. Kairo should show `mangago.me` because:
   - `enabled` is `true`
   - `status` is `experimental`, not `disabled`
   - `capabilities.search` is available
   - `sourceDefinition` points to `sources/mangago.me.yaml`
   - `sourceDefinitionJson` points to `sources/mangago.me.json`

## Do not hide the source just because it is experimental

Bad behavior:

```ts
if (source.status !== 'stable') return null;
```

Better behavior:

```ts
if (source.status === 'disabled' || source.enabled === false) return null;
return {
  ...source,
  badge: source.status === 'experimental' ? 'Experimental' : 'Stable',
};
```

## Do not hide adult-content sources globally

Bad behavior:

```ts
if (source.adultContent) return null;
```

Better behavior:

```ts
if (source.adultContent && !adminSettings.showAdultSources) {
  return { ...source, hiddenReason: 'adult-content-filter' };
}
```

In admin mode, show it with an explicit badge so the admin can decide.

## Do not require live health to show a source

Mangago may return protection or temporary 403 responses. Discovery should not depend on live health.

Bad behavior:

```ts
const health = await fetch(source.baseUrl);
if (!health.ok) return null;
```

Better behavior:

```ts
return {
  ...source,
  health: 'unchecked',
};
```

Run health checks after the source appears in the admin UI.

## Regression test to add in Kairo

```ts
test('experimental adult source remains visible to admin', async () => {
  const repo = await importRepoFixture('kairo-mangago-source-repo/index.min.json');
  const sources = filterSourcesForAdmin(repo.sources, {
    showAdultSources: true,
    includeExperimental: true,
  });

  expect(sources.some((s) => s.id === 'mangago.me')).toBe(true);
});
```
