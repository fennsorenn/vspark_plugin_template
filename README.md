# vspark plugin template

Starting point for a [vspark](https://github.com/fennsorenn/vspark) plugin. On
GitHub this repository is meant to be a **template repository** — click
**Use this template** rather than forking, so each plugin gets its own clean
history and can be private.

> **SDK:** `sdk-preview/` is a copy of `@vspark/plugin-sdk` 0.1.0 (vspark
> `packages/plugin-sdk`). Once it is published to npm, replace
> `"@vspark/plugin-sdk": "file:./sdk-preview"` in `package.json` with the npm
> version and delete `sdk-preview/`. Host documentation: vspark
> `dev-notes/modules/plugins.md`.

## What a plugin is

A zip that vspark downloads from a GitHub Release (listed in vspark's plugin
registry) and unpacks:

```
plugin.json   id, version, apiVersion, vspark version range, names, network hosts
backend.mjs   runs in the vspark server: nodes, account providers, services
shared.mjs    runs in server AND editor: Action kinds, responses, layer composites
ui.mjs        optional React components (custom Action forms)
locales/      en + de strings, namespace plugin-<id>
help/         en + de help pages
```

## Rules

- **The SDK is injected, never bundled.** Each entry default-exports a factory
  `(sdk) => …`. Import only *types* from `@vspark/plugin-sdk`. vspark keeps node
  port metadata in its own module state, so node classes must use the
  decorators and `Node` base class from `sdk.signal` — which is why node classes
  are defined inside a function (see `src/backend/nodes/greet.ts`).
- **Prefix everything with the plugin id**: node kinds (`example_greet`),
  Action kinds, response types, composite types, data fields (`exampleGreeting`).
- **`shared` stays pure**: no Node APIs, no DOM, no network.
- **Prefer declarative UI**: response fields and Action forms are described as
  `FormField` lists that vspark renders; layers are feed-layer templates. Only
  reach for `ui.mjs` when that is not enough.
- **Do not subclass decorated node classes**; write each node class out.
- Every user-visible string goes into `locales/en` **and** `locales/de`. Keys the
  host looks up: `kinds.<kind>.label|description` (Action kinds), the `label` you
  give response types / form fields, and for layer widgets `type.<type>`,
  `group.<group>`, `setting.<key>`, `option.<key>.<option>`.
- Editor features talk to the backend through mesh data (`ctx.data.publish`),
  never through `ctx.http.router()` — that router is for outside callers
  (webhooks, OAuth redirects).

## Start a new plugin

1. **Use this template** → new repo (e.g. `vspark_<name>`).
2. Change `id`, `name`, `description`, `author`, `homepage`, `network` in
   `plugin.json` and `PLUGIN_ID` in `src/shared/ids.ts`; rename the package in
   `package.json`.
3. Replace the example node, response and banner layer; update `locales/` and
   `help/`.
4. `pnpm install && pnpm lint && pnpm test`.

## Develop against a local vspark

```bash
pnpm dev
```

This builds into `dist/` and rebuilds on change. Point vspark at it in its
`config.json` (restart vspark after changing it; the editor picks up a rebuilt
`shared.mjs` on reload):

```json
{ "plugins": { "dev": ["/absolute/path/to/this/repo/dist"] } }
```

## Release

1. Bump `version` in `plugin.json`.
2. Tag `v<version>` and push the tag.
3. The **Release** workflow builds `release/<id>-<version>.zip`, attaches it with
   its `.sha256` and `registry-entry.json` to a GitHub Release, and prints the
   entry in the run summary.
4. Add that entry to the plugin's `versions` list in vspark's
   `plugins/registry.json` (a PR to vspark).

`pnpm package` does the same locally.

## Scripts

| Script | |
|---|---|
| `pnpm build` | Build `dist/` |
| `pnpm dev` | Build and watch |
| `pnpm package` | Build, zip, SHA-256, registry entry |
| `pnpm lint` | Type-check |
| `pnpm test` | Vitest |
