# Implementation specification

## Navigation and screen inventory

Use four stable destinations: **Home**, **Location**, **Messages**, **Settings**. SOS is an action above the tab bar, not a fifth destination. Keep the tab bar visible on pushed settings and detail views. Present timer setup, device pairing and the emergency session as focused modal flows. In the prototype these modal flows replace the phone content; native code should provide explicit dismissal and preserve each tab's navigation stack.

| Screen | Content and main actions | Key states |
| --- | --- | --- |
| Home | Logo, profile, connection, shift card, Amber Timer, Amber Alert, Fall detection, Mileage, SOS | Connected/offline; shift idle/active; timer idle/running/due; detection off/on |
| Amber Timer | Duration picker, escalation explanation, large remaining time, start/check-in/extend/stop | Idle; running; check-in complete; overdue; escalation pending/acknowledged/error |
| Location | Map, last successfully sent time, accuracy, update/history, SOS | Permission denied; locating; sending; sent; stale; unavailable; send failed |
| SOS active | Clear emergency heading, alert state, location state, cancel | Activation pending; acknowledged; failed/retrying; active; cancellation pending/acknowledged |
| Fall detection | Detection toggle, sensitivity, inactivity toggle and duration | Off/on; dependent controls disabled/enabled; configuration save pending/error |
| Settings | Profile; configuration, device, notifications; legal/logs; logout | Signed in; notification permission/delivery issues; device disconnected |
| SOS device | Device identity, connection, battery, name, find, disconnect, add | Connected/disconnected; unknown/low battery; out of range; operation failure |
| Add SOS device | Proximity guidance, two steps, find, discovered device, connect | Bluetooth unavailable/denied; searching; found; connecting; connected; timeout/error |

Messages includes New message, Message templates, an editable composer and a sent-message list. Mileage has a minimal supporting view. Amber Alert opens a contact-flow preview. Existing app workflows should supply their production services; the handoff does not invent a messaging transport contract or call destination.

**Messaging:** New message opens a composer addressed to Orbis. Message templates offers three editable examples: Starting a task, Task complete and Running late. The composer accepts up to 1,000 characters, disables Send when blank, retains the draft when dismissed, and adds a message to the current session's sent list. Opening a sent item shows its full content. All user text is escaped before rendering. The presentation status reads “Sent”; the mock-up still makes no network call, and reloading clears the session. Production should source approved templates from the app's configuration and use its authenticated messaging API. Model pending, sent, delivered, failed and retry states from real acknowledgements; do not present a local append as successful delivery. The 1,000-character limit is a prototype proposal, not a known backend limit.

## Components and measurements

All dimensions are points in native layouts and equivalent CSS pixels in the web reference. Reference canvas: 393 × 852. Account for real system safe areas rather than hardcoding screenshot status bars or home indicators into a native app.

| Component | Reference |
| --- | --- |
| Screen gutter | 20 |
| Group | White/system grouped surface, radius 18; typically 16 internal padding |
| Primary button | 50 minimum height, 12 radius, 17 semibold, navy fill/white label |
| SOS button | Same size; red surface #D60000, white bell and label |
| List row | 54 minimum height, 16 horizontal inset; expand with type size |
| Touch target | At least 44 × 44 preferred; visible icon may be 24 |
| Type | System font; large title 34 bold, section 21 bold, headline 18 semibold, body 17 |
| Icons | Consistent 24 point system symbols; distinguish selected tab by weight and label |
| Separators | Fine semantic separator, inset to group content |

The preview has a larger-text toggle and scrollable content. Use actual Dynamic Type in the native implementation; avoid fixed heights that truncate text. Keep SOS and main controls reachable with large type, short screens and landscape. Brand colours come from the website; app surfaces and semantic variants are design decisions rather than a formal corporate brand guide.

## Native component mapping

| Web primitive | Native mapping |
| --- | --- |
| `tabs`, `tab` | `TabView` / `UITabBarController` with labelled SF Symbols |
| `group`, `row` | Inset grouped `List`/`Form` sections or equivalent reusable rows |
| `primary`, `secondary`, `danger` | Accessible `Button` styles using shared theme values |
| `switch` | Native `Toggle` / `UISwitch` |
| `timer-picker` | Native wheel picker; enforce valid duration and approved limits |
| `sheet` | Native sheet or confirmation dialog with dismissal and accessible focus |
| `map` | MapKit with the actual user location and accuracy; never ship the illustrative map |
| `logo` | Supplied SVG converted to a vector PDF asset if required by the iOS pipeline |

Suggested SF Symbol metaphors: `house.fill`, `location`, `message`, `gearshape`, `timer`, `phone`, `shield.checkered`, `figure.fall`, `car`, `bell.fill`, `battery.100percent`, `speaker.wave.2`, `chevron.right`. Validate symbol availability against the app's actual minimum iOS version; the SVG icons in the web source remain the portable reference.

## Interaction proposals

**Red alert:** the button's main label is “SOS”, with a white “Hold to raise” subtitle inside it. Holding for 1.5 seconds fills the button from left to right, updates the accessible progress value and opens the active alert screen on completion. Progress uses a darker red fill to retain white text contrast. A short tap does nothing. Releasing early, moving outside the button, losing focus or cancelling the pointer resets progress. Holding Space or Enter provides the same interaction with a keyboard. The active screen has a corresponding “Hold to cancel red alert” control with its progress inside. Final activation/cancellation timing and authentication must follow the app's existing approved operational requirements. Native delivery should add appropriate haptics, accessible custom actions and text feedback. Do not silently cancel an alert locally before the monitoring service confirms cancellation.

**Timer:** changing the duration is disabled while running. Start stores a deadline, extension adds five minutes, “I'm safe” completes a check-in, and Stop asks for confirmation. Calculate remaining time from a deadline rather than decrementing counters. The web timer is illustrative and does not survive a reload. Production timers must survive backgrounding, termination and relaunch according to the existing safety architecture; coordinate notifications and server escalation. Never rely on a JavaScript interval for a real safety check-in.

**Location:** display the last *successfully transmitted* position, its age and accuracy. Distinguish permission, fix acquisition and network delivery. “Shared” must only appear after backend confirmation. A stale or failed location must stay visible as such. Request permissions in context using native explanations. The prototype's map, age, accuracy and updates are all simulated.

**Detection:** off switches disable their dependent options. Persist configuration only after the real service/SDK accepts it. Do not replace the existing fall-detection or inactivity algorithm; sensitivity labels must map to documented values.

**Device:** show a confirmed connection and battery reading, not optimistic defaults. Discovery needs loading, denied permission, no results, timeout and retry states. Finding, naming and disconnecting must use the real vendor SDK. The generated white button is a concept illustration, not an engineering-accurate representation of a certified device. Replace with approved device-specific assets for production.

**Feedback:** use persistent inline status for safety-critical failures. The prototype's notices are dismissible and do not vanish on a short timeout. Preserve an accessible focus destination when closing sheets. Keep focus inside modal dialogs; announce success and failures without speaking every countdown tick.

## Accessibility and appearance

- Adopt native semantic text/background colours and system text styles; use the Orbis navy/cloud pairing for accent adaptation.
- Convey status through text and an icon as well as colour. Do not label a worker “safe” solely because connectivity is available.
- Use 44-point preferred targets and sufficient space between controls. Grow rows and stack labels under accessibility text sizes.
- Provide VoiceOver labels, values, hints, logical reading order and custom actions for the hold gesture.
- Pair essential audio with visible feedback and appropriate haptics. Never use flashing full-screen emergency animation.
- Respect Reduce Motion and Increase Contrast. Check contrast for every actual text/control pairing in both appearances.
- Validate VoiceOver, Voice Control, Switch Control, external keyboard, Dynamic Type and landscape on real devices. The web preview is not an accessibility certification.

## Source and service integration

`app.js` contains shared `icon`, `row`, `toggle`, `hold`, `sheet` and navigation renderers. `screens` maps the view names to screen-specific renderers, and `action` applies simulated state changes. This intentionally dependency-free source is a visual and interaction reference, not the production application's domain layer.

Connect the native screens to the existing authenticated account, monitoring service, server time, check-in deadline, emergency acknowledgement/cancellation, location telemetry, detection SDK, BLE SDK, permission state and audit logging. Add loading, failure and recovery states before release. Never log precise coordinates or contact information in user-exportable diagnostics without the app's existing safeguards.

