# Cody Edwards, portfolio

My portfolio, built with Next.js, React and TypeScript.

- **Inspect mode** copies the CSS, Tailwind or React for any part of the page. It's a small version of the idea behind [DivBurglar](https://github.com/Keanu-Weeves/DivBurglar).
- **HearthOS** plays through a sample day as you scroll.
- **Three case studies** live in `src/app/work`.

## Run it

```sh
npm install
npm run dev
```

## Check it

```sh
npm test
npm run typecheck
npm run lint
npm run build
```

## Deploy it

Netlify builds it from `netlify.toml` and serves the plain files in `out/`. Set `SITE_URL` (for example `https://example.com`) once there's a custom domain, so the sitemap and share previews use it.
