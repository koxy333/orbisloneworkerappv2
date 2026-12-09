# Validation record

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
