# galavi-docs

Documentation site for the [Galavi](https://github.com/i-z-j/galavi) WebGPU visualization library.

Live site: <https://i-z-j.github.io/galavi-docs/>

## Local development

```bash
bun install
bun run dev           # http://localhost:5173 (auto-runs docs:api first)
```

## API reference

`api/*.md` is committed to this repo. Regenerate it from local galavi source whenever the public API changes:

```bash
bun run docs:api      # requires sibling checkout at ../galavi/
git add api && git commit -m "docs: regenerate api"
```

The CI build does **not** run TypeDoc — it only runs `vitepress build` against the committed `api/`. This keeps galavi-docs a pure, standalone docs repo.

## Build

```bash
bun run build         # vitepress build
bun run preview
```

Output goes to `.vitepress/dist/`.

## Deployment

GitHub Actions deploys `.vitepress/dist/` to GitHub Pages on every push to `main`. See [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

## Editing

| File / folder         | Purpose                                          |
| --------------------- | ------------------------------------------------ |
| `index.md`            | Landing page (VitePress home layout).            |
| `guide/`              | Hand-written guide — getting-started, design, architecture, plugins. |
| `api/`                | TypeDoc-generated API reference (committed).     |
| `api-intro.md`        | Curated intro injected at the top of `api/index.md` by TypeDoc. |
| `.vitepress/config.ts`| Site config — nav, sidebar, theme.               |
| `typedoc.json`        | TypeDoc settings for regenerating `api/`.        |
| `public/`             | Static assets (favicon, hero image).             |

## License

The Galavi library and these docs are GPL-3.0.
