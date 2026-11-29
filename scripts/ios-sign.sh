#!/usr/bin/env bash
set -euo pipefail
umask 077
: "${APPLE_TEAM_ID:?Missing APPLE_TEAM_ID}" "${IOS_CERTIFICATE_P12:?Missing certificate}" "${IOS_CERTIFICATE_PASSWORD:?Missing password}" "${IOS_PROVISIONING_PROFILE:?Missing profile}"
tmp=$(mktemp -d)
keychain="$tmp/signing.keychain-db"
password=$(openssl rand -hex 24)
cleanup(){ security delete-keychain "$keychain" >/dev/null 2>&1 || true; rm -rf "$tmp"; }
trap cleanup EXIT
printf '%s' "$IOS_CERTIFICATE_P12" | base64 -D > "$tmp/cert.p12"
printf '%s' "$IOS_PROVISIONING_PROFILE" | base64 -D > "$tmp/profile.mobileprovision"
security create-keychain -p "$password" "$keychain"
security set-keychain-settings -lut 21600 "$keychain"
security unlock-keychain -p "$password" "$keychain"
security import "$tmp/cert.p12" -k "$keychain" -P "$IOS_CERTIFICATE_PASSWORD" -T /usr/bin/codesign -T /usr/bin/security
security set-key-partition-list -S apple-tool:,apple: -s -k "$password" "$keychain"
security list-keychains -d user -s "$keychain" login.keychain-db
security cms -D -i "$tmp/profile.mobileprovision" > "$tmp/profile.plist"
uuid=$(/usr/libexec/PlistBuddy -c 'Print :UUID' "$tmp/profile.plist")
app=$(/usr/libexec/PlistBuddy -c 'Print :Entitlements:application-identifier' "$tmp/profile.plist")
test "$app" = "$APPLE_TEAM_ID.pl.kno.homecraft"
mkdir -p "$HOME/Library/MobileDevice/Provisioning Profiles" "$HOME/Library/Developer/Xcode/UserData/Provisioning Profiles"
cp "$tmp/profile.mobileprovision" "$HOME/Library/MobileDevice/Provisioning Profiles/$uuid.mobileprovision"
cp "$tmp/profile.mobileprovision" "$HOME/Library/Developer/Xcode/UserData/Provisioning Profiles/$uuid.mobileprovision"
# Reserve a new build-number range above the previously uploaded integer builds.
# Include the attempt so rerunning a workflow does not reuse the same number.
run=${GITHUB_RUN_NUMBER:-1}
attempt=${GITHUB_RUN_ATTEMPT:-1}
[[ "$run" =~ ^[1-9][0-9]*$ && "$attempt" =~ ^[1-9][0-9]*$ ]] || { echo "Invalid build sequence"; exit 1; }
major=$((1000 + run / 100))
minor=$((run % 100))
(( major <= 9999 && attempt <= 99 )) || { echo "Build sequence out of range"; exit 1; }
build_number="$major.$minor.$attempt"
echo "HomeCraft build number: $build_number"
xcodebuild -project ios/App/App.xcodeproj -scheme App -configuration Release -destination 'generic/platform=iOS' -archivePath ios-build/HomeCraft.xcarchive DEVELOPMENT_TEAM="$APPLE_TEAM_ID" CODE_SIGN_STYLE=Manual CODE_SIGN_IDENTITY="Apple Distribution" PROVISIONING_PROFILE_SPECIFIER="$uuid" MARKETING_VERSION=1.0.0 CURRENT_PROJECT_VERSION="$build_number" archive
cat > "$tmp/export.plist" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<plist version="1.0"><dict>
<key>method</key><string>app-store-connect</string>
<key>teamID</key><string>$APPLE_TEAM_ID</string>
<key>signingStyle</key><string>manual</string>
<key>provisioningProfiles</key><dict><key>pl.kno.homecraft</key><string>$uuid</string></dict>
<key>manageAppVersionAndBuildNumber</key><false/>
</dict></plist>
PLIST
xcodebuild -exportArchive -archivePath ios-build/HomeCraft.xcarchive -exportPath ios-export -exportOptionsPlist "$tmp/export.plist"
