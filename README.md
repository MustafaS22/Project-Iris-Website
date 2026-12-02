![Iris by AriZe. Meet Iris. Get Iris.](docs/readme/banner.jpg)

<h1 align="center">Iris Website</h1>

<p align="center">The public home for Iris, from the interactive tour to the latest download.</p>

<p align="center">
  <a href="https://iris.relay-mustafas22.workers.dev/"><strong>Visit the website</strong></a> ·
  <a href="https://iris.relay-mustafas22.workers.dev/download">Downloads</a> ·
  <a href="https://iris.relay-mustafas22.workers.dev/releases">Release notes</a> ·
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

The site uses React and Vinext on a Cloudflare Worker at https://iris.relay-mustafas22.workers.dev. **D1** (`iris-releases`) stores release records and **R2** (`iris-releases`) serves installers. Configuration is in `wrangler.jsonc`.

```sh
npm run deploy                     # build and deploy the Worker
npm run db:migrate                 # apply D1 migrations
npx wrangler secret put NAME       # ADMIN_EMAIL, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, SESSION_SECRET, FISH_API_KEY, FISH_SECONDARY_API_KEY, FISH_VOICE_ID
```

Publish a release from the terminal (the `/admin` release desk does the same in the browser):

```sh
node scripts/publish-release.mjs --platform macos --file Iris-2.1.18.dmg --version 2.1.18 --notes "What changed" --updater updater.json
node scripts/publish-release.mjs --platform windows --file Iris-Windows-1.1-Setup.exe --version 1.1 --notes "What changed"
```

Production credentials and installer binaries are excluded from this repository. The preview DMG and iPhone IPAs under `public/releases` are copied in locally before deploying.

## Project links

[Report a website issue](https://github.com/MustafaS22/Project-Iris-Website/issues) · [Source manifest](SOURCE_MANIFEST.json) · [Source sync](tools/sync-source.py)

Built by **AriZe**. Third-party assets and dependencies retain their own terms. This repository carries no additional blanket license.
