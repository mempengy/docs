# Mempengy Docs

Documentation website for [Mempengy Work](https://work.mempengy.com), built with [Docusaurus](https://docusaurus.io/) and automatically deployed to GitHub Pages on push to `main`.

## Local Development

```bash
npm install
npm start
```

This starts a local development server with hot reloading.

## Build

```bash
npm run build
```

Generates static files into `build/`.

## Type Check

```bash
npm run typecheck
```

## Deployment

Pushing to the `main` branch triggers `.github/workflows/deploy.yml`, which builds the site and deploys it to GitHub Pages using `actions/deploy-pages`.

Make sure GitHub Pages is configured in your repository settings:
**Settings → Pages → Build and deployment → Source: GitHub Actions**.
