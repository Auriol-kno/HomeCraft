# HomeCraft — iOS / TestFlight

Registered bundle identifier: `pl.kno.homecraft`.
Version 1.0.0; CI build number is GITHUB_RUN_NUMBER. The native shell packages the web assets locally; no remote server URL is used. Existing Safari/PWA data is NOT automatically transferred to the native WebView. Do not delete the existing PWA. Review export/import coverage before migrating data.

## First stage
Open the iOS build pull request. GitHub Actions runs an unsigned iOS Simulator build using macOS 26 and Capacitor 8.0.0. This artifact cannot be installed on a physical iPhone. Verify the build and simulator flow before merging. The existing website build is unchanged.

## Apple setup (owner)
1. Active Apple Developer Program membership.
2. Register explicit App ID pl.kno.homecraft in Certificates, Identifiers & Profiles. Create an iOS App Store distribution profile for this ID and an Apple Distribution certificate with its private key.
3. Create the HomeCraft iOS app record in App Store Connect. Choose the registered bundle ID.
4. Generate a team App Store Connect API key with an appropriate upload role. Never paste credentials in chats or commits.
5. Create GitHub environment testflight and restrict deployments to main. Add secrets: APPLE_TEAM_ID, IOS_CERTIFICATE_P12 (base64), IOS_CERTIFICATE_PASSWORD, IOS_PROVISIONING_PROFILE (base64), ASC_KEY_ID, ASC_ISSUER_ID, ASC_PRIVATE_KEY (raw .p8).
6. After merge and successful checks, Actions > iOS build > Run workflow > main. The workflow attempts to archive, export and upload to Apple. Verify upload and processing in App Store Connect > HomeCraft > TestFlight; complete export compliance and select internal testers.

## Before beta release
Validate app icon, signing, actual archive privacy manifest and required-reason APIs, privacy disclosures, offline startup, dark mode, safe areas, timers (including suspended/locked app), export/import and photos on a real iPhone. Background notifications, native file sharing and migration of all existing browser data are not implemented here. A packaged web app does not guarantee App Review approval; review Apple's minimum functionality requirements before App Store submission.

Never commit signing material. Native iOS project is generated during CI, not yet checked into source control. This pipeline is a first implementation, not a verified signed build.

## Updating a beta
After green CI and merge to main, open Actions > iOS build > Run workflow > main, enable Upload signed build to TestFlight and run. The workflow increments CURRENT_PROJECT_VERSION using GITHUB_RUN_NUMBER; keep marketing version 1.0.0 during beta. Internal testers receive the next build automatically if automatic distribution is enabled, otherwise assign it to HomeCraft Beta. Existing app data should remain when installing an update with the same bundle ID; verify on device. Do not uninstall the previous build.

## Native audio and install hint
Native Capacitor builds hide the Safari home-screen install prompt. iOS uses a playback audio session with mixWithOthers, and Web Audio resumes on touch/foreground. Verify coffee alert test, kitchen timer completion, silent switch and volume on a real iPhone. Background/locked-screen alarms and spoken prompts are not guaranteed by this change; native notifications remain a separate task.
