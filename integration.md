
# Integration Guide

This guide will help you integrate the Self.xyz Mobile SDK into your React Native application.

## Installation

### 1. Install Dependencies

Install the required packages using Yarn:

```bash
yarn add tamagui @selfxyz/mobile-sdk-alpha
```

### 2. iOS Configuration

#### Update Info.plist

Add the following NFC and camera permissions to your `ios/sdkTest/Info.plist` file:

```xml
<!-- NFC Reading Permissions -->
<key>com.apple.developer.nfc.readersession.iso7816.select-identifiers</key>
<array>
    <string>A0000002471001</string>
    <string>A0000002472001</string>
    <string>00000000000000</string>
</array>

<!-- Camera Permission -->
<key>NSCameraUsageDescription</key>
<string>This app needs camera access to scan documents for verification purposes.</string>
```

#### Update Podfile

Add the NFC Passport Reader dependency to your `ios/Podfile`:

```ruby
pod "NFCPassportReader", git: "https://github.com/seshanthS/NFCPassportReader", commit: "9eff7c4e3a9037fdc1e03301584e0d5dcf14d76b"
```

#### Install iOS Dependencies

Navigate to the iOS directory and install the pods:

```bash
cd ios && pod install
```

> **Note**: Make sure to run `pod install` after updating your Podfile to install the new dependencies.

## Next Steps

After completing the installation and configuration steps above, you can start using the Self.xyz Mobile SDK in your application. Refer to the SDK documentation for usage examples and API reference.

## Troubleshooting
- **NFC Capability**: Ensure your iOS app has the NFC capability enabled in your Xcode project settings (Project → Capabilities → Near Field Communication Tag Reading)
- If you encounter build issues, try cleaning your build cache: `cd ios && rm -rf build && pod install`
- Ensure you have the latest version of CocoaPods: `sudo gem install cocoapods`
- For NFC functionality, make sure your iOS device supports NFC and has iOS 13.0 or higher