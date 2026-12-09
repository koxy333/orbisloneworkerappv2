## 9 December — Settings without SOS dock

Removed the SOS dock from Settings, SOS device, and video device overview/detail screens. Setup screens already omit it. Browser checks confirmed zero SOS dock buttons on these Settings screens and one on Home. JavaScript syntax and static build pass.

## 9 December — SOS alignment and singular device wording

Verified at 393 × 852: the bell/SOS heading and Hold to raise subtitle share the button centre (0 px offset). Subtitle is white. Changed app labels to Video device and Manage camera. JavaScript syntax and static build pass.

# Validation record

## 9 December 2026 — one video device only

Add video device now states “This will replace your existing video device” and “You can have only one video device.” The device overview repeats the one-device rule. When changing connection types, the discovery sheet identifies the existing camera and offers “Replace video device”. A successful connection assigns a single-entry device collection rather than appending another camera, and clears the previous stream state.

Browser checks: cancelled USB-C replacement retained the original Osmo and a count of 1; confirmed USB-C replacement removed the Osmo and left a count of 1; replacing USB-C with Osmo again left a count of 1, zero USB-C entries and one Osmo entry. No browser warnings/errors observed. The 393 × 852 Add device screenshot includes the replacement warning. This supersedes the earlier multi-device behaviour described in historical validation records below.

## 9 December 2026 — video devices, SOS refinement and Shaun profile

Added a video-device module and verified Settings → Video devices → selected camera. The preview uses a generated first-person body-worn image following the user's correction to the initial concept. The greeting and profile now read Shaun, with S initials.

Checked in the in-app browser:

- USB-C: Add video device → USB-C camera → Find camera → Connect camera; the connected USB-C view appeared. The Osmo-only trigger toggle was absent.
- Osmo: Add video device → DJI Osmo Nano → Find Osmo Nano → Connect camera; returned to the connected Wi-Fi device view without opening another app.
- Osmo triggering toggled on. Stream on alarm toggled off disabled the duration row; enabling it restored the row.
- Timed duration rejected 0, accepted 2 minutes and saved it. Continuous mode hid the numeric field and saved “Continuous”.
- Raised a red alert with Continuous selected: the alert view displayed Video streaming / Continuous. Stop video stream left the red alert active.
- Raised a red alert with the USB-C camera's timed mode: the stream state displayed “5:00 remaining” and a running deadline. Hold cancellation returned Home and stopped the stream state.
- SOS has its progress bar inside the button, main label SOS and white “Hold to raise” subtitle. Read the partial progress at 54% and confirmed the subtitle computed as rgb(255,255,255); release reset it.
- Mobile at 393 × 852, and dark/larger text at 320 × 740: document width matched the viewport with no horizontal overflow. The preview image loaded at native width 1672 pixels. No temporary demo/prototype wording appeared.
- No application console errors or warnings observed during these flows. JavaScript syntax checks passed for both source files.

Visual comparison: the camera header, preview frame, two switch rows, duration row, connection selector, three-step Wi-Fi flow and duration segmented control follow `design/video-device-concept.png`. The requested body-worn image replaces the concept's third-person footage. A device-list screen, USB-C guide, connection result sheet and disconnected state extend the same components. The SOS label/subtitle and in-button fill follow the user's later instruction.

The review found that a prior dark-mode selector coloured enabled in-app switches grey; corrected it to use the positive-state colour. Increased duration stepper targets to 44 pixels and used a darker red progress fill so white SOS text keeps its contrast during a hold.

These checks cover the mock-up's local UI behaviour only. No physical device, SDK, Wi-Fi stream, USB capture, remote camera trigger or monitoring-service delivery was tested or implemented. Full timed-stream expiry, real iPhone keyboard/safe-area behaviour and native accessibility remain integration work. See `docs/video-integration.md`.

## 9 December 2026 — final app presentation and red-alert hold

Removed temporary demo/simulation wording from all app screens, dialogs, notices and accessibility labels, plus the mobile banner. The mock-up remains a local interaction model; it does not contact the monitoring service. Developer documentation retains that integration boundary.

The red-alert control reads “Hold to raise red alert” and has a separate progress bar. Verified with real browser input:

- A 350 ms hold releases without raising an alert; progress resets to zero.
- A 1,800 ms pointer hold completes the 1,500 ms threshold and opens “Red alert activated”.
- Captured the progress bar at 53% before release, then verified it reset without activation.
- A full pointer hold on “Hold to cancel red alert” returns to Home.
- A held Space key also completes the cancellation action.
- Checked mobile layout at 393 × 852 with no document overflow.
- Composed and sent a message; the visible status is “Sent” and feedback is “Message sent.”
- Source scan found no demo, simulation or prototype wording in `prototype/app.js` or `prototype/index.html`. No browser warnings/errors observed in the checked flows.

Current screenshots: `design/implemented-home.jpg`, `design/red-alert-progress.jpg`, `design/red-alert-active.jpg`, `design/implemented-messages.jpg`, `design/implemented-composer.jpg`. The concept boards and earlier dark-mode desktop image are historical design references; current source and screenshots take precedence.

The records below describe the earlier 8 December version and are retained as change history.

8 December 2026. Tested using the built-in browser against the dependency-free static build. This record concerns the design prototype, not native safety functionality.

## Environment

- Local build: `node build.mjs`; JavaScript syntax: `node --check prototype/app.js`.
- Browser: in-app Chromium browser, desktop viewport 1654 × 1200.
- Mobile: 393 × 852; compact layout and larger-text geometry also checked at 320 × 740.
- Reference app canvas: 393 × 852 on desktop. Screenshots in `design/` include the rendered home screen and dark-appearance desktop preview.
- Browser console: no application errors or warnings observed during the checked flows.

## Interaction checks

| Flow | Observed result |
| --- | --- |
| Home → Start shift | Shift card changes to active and offers End shift |
| Amber Timer → Start → Add 5 min → I'm safe | Running state appears, deadline extends, completion returns Home |
| SOS activation → normal activation alternative → confirm | Active alert screen with Demo label appears |
| Active SOS → cancel alternative → confirm | Returns Home with cancellation notice |
| Fall detection → enable | Sensitivity becomes enabled; inactivity settings remain dependent on their own toggle |
| Settings → SOS device → Add → Find → Connect | Discovery sheet appears, connection completes, detail view and success notice appear |
| Location → Update | Last-sent age becomes “Just now”; notice states that nothing was transmitted |
| Dark appearance | Background, surfaces, text, logo, buttons and separators adapt |
| Larger text and compact viewport | Content remains horizontally contained and scrolls vertically; SOS and navigation stay reachable |
| Messages → New message → Send | Blank send is disabled; entering text enables it; send adds the text to the session's sent list |
| Message templates → Task complete → edit → Send | Template pre-fills the composer; edits are retained in the sent message |
| Sent message → open | Detail sheet shows the complete text and explicit non-delivery status |

Messaging was added after the initial visual handoff. Its main screen and composer were inspected at 393 × 852 and desktop size. Both custom composition and edited-template sending were exercised. Character count and empty-message validation responded correctly; the console remained free of application warnings/errors during these flows. `design/implemented-messages.jpg` and `design/implemented-composer.jpg` show the resulting layout. All sending is a session-only simulation.

The 393 × 852 mobile document measured exactly 393 pixels wide and 852 high after the overflow fix. At 320 × 740 it measured 320 wide and 740 high, with the enlarged content scrolling within the app body.

Long-hold timing, timer expiry over a full timed session, every secondary settings option, real mobile Safari, real hardware and native assistive technologies have not been exhaustively tested. The SwiftUI token bridge has not been compiled in Xcode in this Windows environment.

## Visual comparison ledger

Compared the branded concept boards and the latest rendered home screenshot using image inspection. Five principal checks: layout/hierarchy, typography, palette/branding, component geometry/spacing, and navigation/icon meaning. Additional checks covered asset framing, mobile overflow and dark appearance.

| Reference | Render comparison / outcome |
| --- | --- |
| Home hierarchy: brand → greeting/connection → shift → safety tools → SOS → tabs | Preserved; no additional app modules inserted |
| Orbis wordmark and palette | Official SVG path geometry used; source defines exact navy #02233D, cloud #D5E2ED, red #D60000, and logo dot #FF0000 |
| Native-style title and grouped surfaces | System font stack, large 34-point title, white groups, 18-point corners, restrained separators |
| Primary control anatomy | Navy filled actions, red SOS, clear labels, consistent 50-point minimum height |
| Icon meanings and tab order | Home, Location, Messages, Settings preserved; SOS is a separate action |
| Mobile screen bounds | Outer scrollbar found and fixed by accounting for the 24-pixel demo notice |
| Dark appearance | Inherited navy text found on dark surfaces; fixed by binding phone foreground to its current text token |
| Device artwork | Standalone generated transparent asset loaded; same visual family as the concept |

## Intentional differences from raster concepts

- The public mobile preview includes a small demo notice. Safety-critical values are explicitly simulated.
- Browser-native selects stand in for a native iOS wheel picker. Generated duplicate wheel values are not implementation requirements.
- The map is a code-native illustrative street diagram with a “Demo location” label, not a live MapKit map.
- Flat exact colour tokens override small gradients and raster colour variation in the generated boards.
- SVG line icons and the local system font approximate native SF Symbols/SF Pro. A native implementation should use system assets and Dynamic Type.
- SOS remains available on additional tab/detail screens, including Settings and device management, for consistent access.
- The active SOS screen includes an additional explicit simulation notice. Real “active” and “shared” states must come from backend acknowledgement.
- Some spacing and body-copy sizing adapt for the working prototype and accessible hit targets; the boards are design direction rather than pixel-perfect native screenshots.

Core above-the-fold Home copy matches the branded concept: “Hi, Jack”, “Connected to Orbis”, shift card, “Safety tools”, “Amber Timer”, “Amber Alert”, “Fall detection”, “Mileage”, “SOS” and the four tabs. Extra copy is limited to prototype context outside the app and the documented simulation notices. No unrelated product claims or metrics added.

The implementation was visually verified against the design direction with the differences listed above. No known clipping or unreadable text remained in the checked default light and dark layouts after fixes.


