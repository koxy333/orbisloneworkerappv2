# Video-device integration handoff

9 December 2026

## Delivered UI

`prototype/video-devices.js` adds Settings → Video device, a device list, USB-C and Osmo Nano Wi-Fi connection flows, a body-worn camera preview image, and per-device alarm settings. The setup remains inside Orbis; no separate camera app is launched by the interface.

The app permits exactly one configured video device. The initial view contains a DJI Osmo Nano to make the camera settings reviewable immediately. Add video device explicitly warns that the new camera will replace the existing device. The discovery confirmation names the camera being replaced when switching connection types. Connection commits replace the device collection with one entry, update the selection and clear the previous stream state. Cancelling setup leaves the original device unchanged. Reconnecting the same camera preserves its settings. Settings persist in memory until reload or logout.

Native integration should commit a replacement only after the new camera's connection succeeds; a cancelled or failed setup must retain the previous device. The one-device limit applies regardless of connection type or the number of discovered cameras.

The preview is an image, as requested, showing a first-person chest-mounted view through a warehouse corridor. It is generated artwork in `prototype/assets/body-worn-preview.png`; it is not a live camera capture. No playback button or false video timeline is displayed.

| Control | Local behaviour |
| --- | --- |
| Trigger red alert from Osmo | Saves a per-device option for the Wi-Fi Osmo. Not shown for a generic USB-C camera. It does not subscribe to hardware events. |
| Stream on alarm | Enables/disables automatic stream state on a red alert; disables the duration row when off. |
| Timed duration | Accepts a whole number from 1 to 120 minutes; invalid input remains in the sheet with a clear error. This range is a UI proposal. |
| Continuous | Streams until stopped or the alert is cancelled; hides the timed input. |
| SOS | Main label “SOS”, white “Hold to raise” subtitle, and progress inside the button. A 1.5-second hold raises the alert view; early release resets. |
| Alarm stream state | For a connected selected device with Stream on alarm enabled, shows streaming status and a real local deadline/countdown or “Continuous”. |
| Stop video stream | Stops the local stream state while leaving the red alert active. Cancelling the alert also stops it. |
| Disconnect | Asks for confirmation, changes the device state and ends any stream for that device. Reconnect returns to its setup flow. |

This is an interactive UI handoff. There are no USB, BLE, Wi-Fi, camera, encoder or monitoring-service transports in this static site, and no video is transmitted. Presentation labels reflect the requested final-app experience.

## Can DJI be integrated directly, without a separate app?

A direct Orbis integration is technically plausible, but an officially supported **Osmo Nano live-video plus camera-button-event SDK** was not confirmed in the public material reviewed on this date. Do not treat the mock-up as confirmation of that capability.

- DJI's public R SDK controller example implements BLE remote control for compatible Osmo Action / Osmo 360 cameras. Its README does not document Nano video access or an iOS Nano SDK: https://github.com/dji-sdk/Osmo-GPS-Controller-Demo
- DJI's Nano documentation describes live view and control through Mimo, and says Nano does not support live streaming as a built-in feature: https://repair.dji.com/help/content?customId=01700043603&lang=en&paperDocType=ARTICLE&re=US&spaceId=17
- The official user manual also requires activation with Mimo before first use. An in-app Orbis integration for normal use does not establish that this initial activation requirement can be bypassed: https://dl.djicdn.com/downloads/Osmo_Nano/20251124/Osmo_Nano_User_Manual_en.pdf
- Unofficial projects demonstrate independent Nano access. `osmo-client` describes Wi-Fi control and live view on desktop systems; Osmosis describes Android access and additional reverse engineering for Nano. These are evidence of feasibility, not official iOS support or a production-ready Orbis SDK:
  - https://github.com/luisreysan/osmo-client
  - https://github.com/KonradIT/osmosis

For the native application, first seek DJI confirmation or partner SDK/protocol access covering the exact Nano model and firmware. If a custom adapter is investigated, validate it on the intended iPhones and cameras. Camera control from an app and detecting physical camera-button presses are distinct capabilities; the latter is required for the proposed Osmo alarm trigger and remains unverified here.

## Native service boundaries

Keep camera transport separate from the screens:

1. **Discovery/connection provider:** discover supported devices, connect/disconnect, report permissions and capability flags. Choose USB-C or Osmo Wi-Fi implementations behind one interface.
2. **Preview provider:** deliver decoded frames to the native preview and expose loading, interruption and reconnect states. Do not use the static sample image as a production feed.
3. **Trigger provider:** emit verified device-originated trigger events. Expose the Osmo trigger option only when this capability is actually available. Apply the existing approved red-alert policy.
4. **Alarm stream coordinator:** start the selected device stream on a confirmed alarm event, enforce the timed deadline or continuous mode, and handle explicit stop/cancellation. Keep server acknowledgement separate from local intent.
5. **Streaming transport:** encode and deliver the camera feed to the real Orbis service. Receiving a Wi-Fi preview is not the same as transmitting a stream to the monitoring centre.

Before choosing a camera, confirm USB video support for the actual camera, phone and iOS deployment target. A USB-C connector alone does not establish live-video compatibility. Validate camera Wi-Fi alongside the monitoring-service uplink, screen lock/background operation, reconnection, battery use, time limits and alarm cancellation with the existing safety architecture.

No unofficial SDK code has been imported, no firmware has been modified, no permissions have been requested, and no physical device support is claimed by this handoff.

