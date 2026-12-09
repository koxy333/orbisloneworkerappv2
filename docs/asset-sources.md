# Asset sources

Retrieved 8 December 2026.

| Item | Source / handling |
| --- | --- |
| Official Orbis wordmark | Original inline SVG from https://www.orbisprotect.com/ ; vector path geometry retained, including #FF0000 dot. Set the wordmark to navy on light surfaces and a suitable light variant on dark surfaces. |
| Brand colours | Website stylesheet at https://www.orbisprotect.com/wp-content/themes/orbis/assets/style.min.css ; `--color-navy: #02233d`, `--color-slate: #374656`, `--color-cloud: #d5e2ed`, `--color-red: red`, `--color-surface-red: #d60000`, background #f4f4f4. |
| Existing app content | User-supplied screenshots. Used to preserve the functional inventory. Personal contact details were not copied into the public preview. |
| Concept boards | Created with the built-in image-generation tool, then revised to use website brand colours. These are design concepts, not screenshots of a shipping iOS app. Source tokens override raster colour drift or generated text artefacts. |
| SOS button render | Created with the built-in image-generation tool from the design concept; true-alpha PNG. Illustrative; not an approved hardware photo. |
| Interface icons | Code-native SVG paths in `prototype/app.js`. Use native SF Symbols where available in the iOS app. |
| Fonts | System stack; no Apple font binaries or commercial website fonts redistributed. |
| Body-worn preview | Created with the built-in image-generation tool as a first-person chest-mounted warehouse view. Saved locally as `prototype/assets/body-worn-preview.png`. No external stock video is embedded or redistributed. |
| Video-device concept board | Created with the built-in image-generation tool in the existing Orbis design system. The final implementation replaces its third-person preview with the user's requested body-worn perspective. |

Design references:

- Apple HIG: https://developer.apple.com/design/human-interface-guidelines
- Designing for iOS: https://developer.apple.com/design/human-interface-guidelines/designing-for-ios
- Accessibility: https://developer.apple.com/design/human-interface-guidelines/accessibility
- Tab bars: https://developer.apple.com/design/human-interface-guidelines/tab-bars

The redesign applies Apple's guidance on focused primary tasks, familiar controls, navigation-only tabs, readable typography, adaptable layouts and alternatives to gesture-only interaction. It is a proposed design, not a claim of Apple approval.
