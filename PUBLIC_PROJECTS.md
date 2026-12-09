# Public-project catalog

Both portfolio READMEs are generated from `public-projects.json`.

When releasing a portfolio tool, verify that it is already public and usable, then add a single entry with Korean and English names and short descriptions. Use `preview` for publicly readable code listed here without a reuse license, or `demo` for a demonstration. Do not add a private repository or a release that only has an empty or placeholder README.

```sh
node scripts/sync-public-projects.mjs
node scripts/sync-public-projects.mjs --check
```

Commit the catalog and both READMEs together. The script only replaces the marked catalog sections.
