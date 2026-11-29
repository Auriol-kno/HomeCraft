#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
npm ci
# Build with the exact versions in package-lock.json before installing native tooling.
# Installing Capacitor at the root with --package-lock=false re-resolves Vite/Rollup.
npx --no-install tsc --noEmit
npx --no-install vite build --base=/
# Install native tooling into an independent package tree, never re-resolve web packages.
native_dir="$(mktemp -d "${RUNNER_TEMP:-${TMPDIR:-/tmp}}/homecraft-native.XXXXXX")"
printf '%s\n' '{"name":"homecraft-native-tools","private":true}' > "$native_dir/package.json"
npm install --prefix "$native_dir" --no-audit --no-fund --save-exact @capacitor/core@8.0.0 @capacitor/cli@8.0.0 @capacitor/ios@8.0.0
# Capacitor resolves its native platform and core from the app's node_modules.
# Copy only the Capacitor scope; invoke CLI from its own tree for transitive dependencies.
mkdir -p node_modules/@capacitor
cp -R "$native_dir/node_modules/@capacitor/." node_modules/@capacitor/
node "$native_dir/node_modules/@capacitor/cli/bin/capacitor" add ios
node "$native_dir/node_modules/@capacitor/cli/bin/capacitor" sync ios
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

