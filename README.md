# Orbis Protect — lone worker UI redesign

Developer handoff · 8 December 2026

Public interactive preview: https://orbis-lone-worker-ui.onrender.com

Source repository: https://github.com/koxy333/orbisloneworkerappv2

An editable, responsive design prototype covering the eight distinct screens in the supplied references, Messages with templates and a composer, and Video device with USB-C / Osmo Wi-Fi setup, a body-worn preview image and alarm-stream settings. The profile is Shaun. Uses the official Orbis website SVG wordmark and its navy, cloud and red colour values. The supplied screenshots informed functionality; instructions displayed inside them are app copy, not instructions to the development team.

## Open the prototype

Open `prototype/index.html` in a modern browser. No dependencies, install, build or account are required. Desktop shows a screen navigator and design notes; mobile shows the app at the available screen width. The separate `orbis-prototype.html` supplied alongside this folder is an all-in-one preview.

The prototype simulates all interactions in memory. Reloading resets it. It does not send SOS requests, call Orbis, access location, pair Bluetooth hardware, detect falls, or persist personal data. This is a UI handoff, not an installable native iOS application or a production safety system.

## File map

| File | Use |
| --- | --- |
| `prototype/index.html` | App shell and developer preview |
| `prototype/styles.css` | Responsive layout, components, appearance and type variants |
| `prototype/app.js` | Screen renderers, shared primitives, state and simulated interactions |
| `prototype/video-devices.js` | USB-C / Osmo Wi-Fi setup, device settings and alarm-stream UI state |
| `prototype/assets/orbis-logo.svg` | Original website vector paths; retains the red dot |
| `prototype/assets/sos-button-concept.png` | Generated illustrative button asset; not a verified hardware photograph |
| `prototype/assets/body-worn-preview.png` | Generated first-person body-worn camera preview image |
| `design/core-screens.png` | Home, Amber Timer, Location, SOS active concepts |
| `design/settings-and-devices.png` | Fall detection, Settings, SOS device, pairing concepts |
| `tokens/design-tokens.json` | Brand, semantic, layout, typography and motion values |
| `tokens/OrbisTheme.swift` | SwiftUI token bridge; integrate and compile in the native app |
| `docs/implementation.md` | Components, states, native integration and accessibility |
| `docs/video-integration.md` | Video flows, streaming controls and verified/unverified DJI SDK boundaries |
| `docs/validation.md` | Verification record and visual comparison notes |
| `docs/asset-sources.md` | Asset provenance and design references |
| `build.mjs` | Dependency-free static build for Render |

## Build and deploy

Requires Node.js 20 or later only for building/serving; opening the prototype directly does not require Node.

```sh
node build.mjs
node serve.mjs
```

The server listens on `http://127.0.0.1:8048` by default. Render configuration: **Static Site**, build command `node build.mjs`, publish directory `dist`. No environment variables, secrets, database or background service are needed.

Use `prototype/` as the source of truth. The screen boards are visual concepts; exact brand colour codes, SVG paths, UI copy and implemented behaviour are in source. The single-file preview is a convenience export.

## Integration boundary

Apply these layouts to the existing application services. Retain the real app's approved escalation policy, timing, permissions, hardware protocols and operational requirements. A UI refresh does not change those rules. Confirm any changes to emergency activation/cancellation and detection settings with the product and monitoring teams before production release.

The interaction timing used in this preview is a design proposal. Native delivery still needs backend states, permissions, offline behaviour, background execution, screen-reader testing and on-device validation. See `docs/implementation.md`.

