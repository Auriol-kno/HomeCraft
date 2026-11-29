#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
npm ci
# Keep native dependencies isolated from the web lockfile and production build.
npm install --no-save --package-lock=false @capacitor/core@8.0.0 @capacitor/cli@8.0.0 @capacitor/ios@8.0.0
npx tsc --noEmit
npx vite build --base=/
npx cap add ios
npx cap sync ios
# Set playback session so kitchen alarms can use audio even with the silent switch.
# Do not enable background audio entitlement; background alarms need separate notifications.
python3 - <<'PY'
from pathlib import Path
p=Path('ios/App/App/AppDelegate.swift')
s=p.read_text()
needle='didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {'
assert needle in s, 'Unexpected Capacitor AppDelegate template'
s='import AVFoundation\n'+s
s=s.replace(needle,needle+'\n        do {\n            try AVAudioSession.sharedInstance().setCategory(.playback, mode: .default, options: [.mixWithOthers])\n            try AVAudioSession.sharedInstance().setActive(true)\n        } catch {\n            NSLog("HomeCraft audio session setup failed: %@", error.localizedDescription)\n        }',1)
p.write_text(s)
PY
# Generate opaque 1024px icon from the existing brand asset.
icon=ios/App/App/Assets.xcassets/AppIcon.appiconset
sips -s format jpeg -z 1024 1024 app/public/icon-512.png --out "$RUNNER_TEMP/homecraft-icon.jpg" >/dev/null
sips -s format png "$RUNNER_TEMP/homecraft-icon.jpg" --out "$icon/AppIcon-1024.png" >/dev/null
cat > "$icon/Contents.json" <<'JSON'
{"images":[{"filename":"AppIcon-1024.png","idiom":"universal","platform":"ios","size":"1024x1024"}],"info":{"author":"xcode","version":1}}
JSON
# Declare the UserDefaults required-reason API used by the Capacitor runtime.
cat > ios/App/App/PrivacyInfo.xcprivacy <<'PLIST'
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
<key>NSPrivacyTracking</key><false/>
<key>NSPrivacyCollectedDataTypes</key><array/>
<key>NSPrivacyAccessedAPITypes</key><array><dict>
<key>NSPrivacyAccessedAPIType</key><string>NSPrivacyAccessedAPICategoryUserDefaults</string>
<key>NSPrivacyAccessedAPITypeReasons</key><array><string>CA92.1</string></array>
</dict></array>
</dict></plist>
PLIST
# Register the manifest as a resource through the Xcode project template's public folder.
cp ios/App/App/PrivacyInfo.xcprivacy ios/App/App/public/PrivacyInfo.xcprivacy

