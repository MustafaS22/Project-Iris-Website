![Iris by AriZe. Meet Iris. Get Iris.](docs/readme/banner.jpg)

<h1 align="center">Iris Website</h1>

<p align="center">The public home for Iris, from the interactive tour to the latest download.</p>

<p align="center">
  <a href="https://projectiris.lovelyabbey.chatgpt.site/"><strong>Visit the website</strong></a> ·
  <a href="https://projectiris.lovelyabbey.chatgpt.site/download">Downloads</a> ·
  <a href="https://projectiris.lovelyabbey.chatgpt.site/releases">Release notes</a> ·
  <a href="https://github.com/MustafaS22/Project-Iris">App source</a>
</p>

## Explore the site

![The Iris homepage with a floating avatar and download links](docs/screenshots/homepage.jpg)

**Interactive feature tour.** Scroll or choose a feature to see nine Iris workflows, including the desktop app, notch, floating mode, and drafting.

![The interactive tour showing the expanded notch over a warm desktop backdrop](docs/screenshots/feature-tour.jpg)

| Platform-aware downloads | Release history |
| :---: | :---: |
| ![Download page with macOS and Windows choices](docs/screenshots/downloads.jpg) | ![Release notes with separate tabs for macOS and Windows](docs/screenshots/release-notes.jpg) |

## How it fits together

| Part | What it does |
| --- | --- |
| **Product pages** | Introduce Iris, show how it works, and guide visitors through installation on Mac, Windows, or iPhone. |
| **Downloads and release notes** | Suggest the download for the visitor’s device, keep the other platform available, and list older macOS and Windows builds separately. |
| **Release desk** | Lets the team sign in with Google, choose a platform, and publish an installer with its release notes. |
| **Sparkle feed** | Delivers signed macOS releases to Iris’s in-app updater. |

## Run it locally

Node 24 or later is recommended.

```sh
npm ci
npm run dev
```

```sh
npx tsc --noEmit
node --experimental-strip-types tests/platforms.mjs
node --experimental-strip-types tests/appcast.mjs
npm run build
```

The site uses React and Vinext on a Cloudflare Worker. **D1** stores release records and **R2** serves installers. For a separate deployment, start with the [hosting example](.openai/hosting.example.json) and supply your own Google OAuth client, admin email, and session secret as server settings. Production credentials and installer binaries are excluded from this repository. Older static downloads and the iPhone preview need their own assets or URLs.

## Deploy on your own Cloudflare account

No ChatGPT or Codex hosting is needed. From a clean checkout:

```sh
npm ci
cp .openai/hosting.example.json .openai/hosting.json   # build-time file only
npm run build
npx wrangler login
npx wrangler d1 create iris-website                      # copy database_id into wrangler.deploy.jsonc
npx wrangler r2 bucket create iris-installers
npx wrangler d1 migrations apply iris-website --remote --config wrangler.deploy.jsonc
npx wrangler secret put SESSION_SECRET --config wrangler.deploy.jsonc
npx wrangler secret put GOOGLE_CLIENT_SECRET --config wrangler.deploy.jsonc
npx wrangler deploy --config wrangler.deploy.jsonc
```

Set `ADMIN_EMAIL`, `GOOGLE_CLIENT_ID` and `GOOGLE_REDIRECT_URI` in the `vars` block of `wrangler.deploy.jsonc`. In the Google Cloud OAuth client, add the same redirect URI (`https://<site host>/auth/google/callback`). The shipped macOS app still points at its original site address for updates and voice; moving those needs a Mac release.

## Project links

[Report a website issue](https://github.com/MustafaS22/Project-Iris-Website/issues) · [Source manifest](SOURCE_MANIFEST.json) · [Source sync](tools/sync-source.py)

Built by **AriZe**. Third-party assets and dependencies retain their own terms. This repository carries no additional blanket license.
