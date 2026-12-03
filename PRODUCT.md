# Product

<!-- impeccable:product-schema 1 -->

Iris by AriZe. This record covers the public Iris website (this project). The Iris app itself is macOS-first.

## Platform

web

## Users

Primary: students on Apple Silicon Macs (macOS 15+) who want help while they work: explaining material, studying, drafting, working through files, and getting help with what is on their screen. Other visitors (general Mac users, people trying the iPhone preview or the Windows test edition) are served, but students come first.

The release desk at /admin has one user: the designated AriZe administrator, who publishes macOS and Windows installers.

## Product Purpose

Iris is a personal AI assistant that lives on the Mac. The website shows what Iris is and what it can do, then gets the visitor to download the current signed DMG. It also keeps every earlier release downloadable, publishes release notes, explains privacy, guides the iPhone and Windows editions, and serves the in-app update feed.

Success: a visitor understands Iris's character and practical abilities, and downloads it.

## Positioning

- **It lives on the Mac.** Iris sits in the notch, as a floating avatar, or in a full desktop window, one shortcut away, instead of in a browser tab.
- **Bring your own model.** Users choose OpenAI, Gemini, Claude, OpenRouter, Groq, Ollama Cloud, or a local model through LM Studio.
- **It sees and points.** With screen access and a supported model, Iris can point to a control, label a diagram, or sketch an explanation on screen.
- **A character.** Iris has a face (the glowing eyes) and a personality, not just a chat box.

## Operating Context

- App surfaces: notch (⌃⌥Space), floating Iris (⌃⌥F voice, ⌃⌥T text), full desktop chat, double-tap drafting (Right ⌘ or Right ⌥), Knowledge and connections, specialist Agents, creation tools, Library, Study Spaces, developer Studio, voice. Shortcuts are changeable in Settings.
- Updates: signed in-app updates through Sparkle; the appcast is served at /api/appcast.
- Hosting: Cloudflare Worker at https://iris.relay-mustafas22.workers.dev. Release records live in D1; installers are GitHub Release assets (MustafaS22/Project-Iris, tag iris-downloads). Web desk uploads are capped at 95 MB by the Cloudflare free plan; larger installers go through scripts/publish-release.mjs.
- Admin: the release desk uses Google sign-in for the designated AriZe administrator only.
- Windows edition: an unsigned test edition and a subset of the Mac app. Windows 2.0 is in progress (owner, December 2026). iPhone: an unsigned preview for sideloading.

## Capabilities and Constraints

- Mac builds are signed for updates but not Apple-notarized; the site must say so.
- Provider requirements, quotas, and charges apply. File actions need granted folders. Privacy settings stay under the user's control.
- Never claim: usage numbers, testimonials, universal computer control, included or unlimited cloud inference, exact Windows parity, or Windows runtime checks beyond what was tested.
- Earlier releases stay downloadable; the newest release is the main download.

## Brand Commitments

- Name "Iris", developer credit "AriZe" on every page.
- Iris's face (dark rounded body with glowing eyes) is the identity.
- Real app screenshots only, supplied by the owner.
- Standing design references the owner chose: sentient-os.ai, heyclicky.com, getjarvis.eu and romeos.cc. Wanted: a character-led desktop experience, confident typography, interactive product demonstrations, and tactile controls. The owner rejected the original generic pale-sage marketing site.
- The owner prefers economical execution without extra approval rounds.

## Evidence on Hand

- Screenshots: public/images/tour/ (desktop, notch, floating, drafting, connections, agents, library, voice) and public/images/current/ (desktop, knowledge, notch).
- iPhone builds: public/releases/iphone/ (1.0 and 1.1 IPA and source).
- The release history (80 releases) lives in D1, with notes per release.
- Absent, and must not be invented: testimonials, customer logos, usage statistics, press, ratings, pricing.

## Product Principles

1. Speak to students first: show Iris helping with real study and work, not abstract AI claims.
2. Show, don't claim: real screens and working demos beat adjectives.
3. Iris is a companion on the Mac, so the character and the Mac's own surfaces (notch, floating window, shortcuts) lead.
4. Be honest about status: preview, not notarized, test editions, provider costs.
5. The user stays in control: their model, their folders, their permissions.
