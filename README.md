# Nutrition Calculator - React Native App

A cross-platform nutrition calculator app built with React Native and Expo. Calculate personalized daily nutritional requirements based on body weight.

## Features

✅ Calculate daily calorie requirements (Weight × 26)
✅ Compute protein needs for muscle building (Weight × 2)
✅ Determine fat intake for hormonal balance (Calories ÷ 30)
✅ Calculate daily fiber requirements (Calories × 0.14)
✅ Calculate carbohydrate needs based on calorie balance
✅ Recommend daily water intake (Weight ÷ 30)
✅ Works offline - no data collection
✅ Native Android app ready for Google Play Store

## What's Included

```
.
├── App.js                      # Main calculator component
├── app.json                    # Expo & Android configuration
├── package.json                # Dependencies
├── eas.json                    # EAS Build configuration
├── babel.config.js             # Babel configuration
├── assets/                     # App icons & splash screen
│   ├── icon.png
│   ├── splash.png
│   └── adaptive-icon.png
├── QUICK_START.md              # 5-step deployment guide (START HERE!)
├── DEPLOYMENT_GUIDE.md         # Detailed Google Play instructions
├── SUBMISSION_CHECKLIST.md     # Pre-submission checklist
├── PRIVACY_POLICY.md           # Required privacy policy
└── README.md                   # This file
```

## Quick Start (Production Deployment)

### 1. Install Tools
```bash
npm install -g expo-cli eas-cli
npm install
eas login
```

### 2. Configure App
Edit `app.json`:
```json
"android": {
  "package": "com.yourname.nutritionapp"  // Change this to unique name
}
```

### 3. Add App Icons
Create `assets/` folder with PNG images:
- icon.png (1024×1024)
- splash.png (1080×2220)
- adaptive-icon.png (1080×1080)

### 4. Build
```bash
eas build --platform android
```

### 5. Deploy
Upload to Google Play Console and submit for review.

**[Read QUICK_START.md for detailed steps]**

## Development Setup

### Local Testing
```bash
# Install dependencies
npm install

# Run on Android emulator
npm run android

# Run on iOS simulator
npm run ios

# Run on device with Expo Go app
npm start
```

### File Structure

- **App.js** - React Native component with UI and calculations
- **app.json** - Configuration for Expo and Android build
- **package.json** - Project dependencies and scripts
- **eas.json** - Build configuration for EAS (Expo Application Services)

## Project Configuration

### app.json Key Fields

| Field | Purpose | Example |
|-------|---------|---------|
| name | App display name | "Nutrition Calculator" |
| slug | URL-safe identifier | "nutrition-calculator" |
| version | App version | "1.0.0" |
| android.package | Unique package ID | "com.sameer.nutritionapp" |
| android.versionCode | Build version number | 1 |
| privacy | Privacy policy URL | "https://..." |

### Updating Version

To release updates:

1. Edit `app.json`:
```json
"version": "1.0.1",
"android": {
  "versionCode": 2
}
```

2. Rebuild:
```bash
eas build --platform android
```

3. Upload new AAB to Google Play

## Building for Production

### Generate Production Build
```bash
# Builds signed AAB (Android App Bundle) for Google Play
eas build --platform android
```

### Manual Testing Before Submission
```bash
# Build APK for manual testing
eas build --platform android --type apk

# Download and install on Android device
adb install app.apk
```

## Google Play Store Information

### Requirements
- Google account
- $25 one-time developer fee
- Unique package name
- Privacy policy URL
- App description & screenshots

### Approval Timeline
- First submission: 2-4 hours
- Updates: 30 minutes - 2 hours

### Support Resources
- Expo docs: https://docs.expo.dev/
- EAS Build: https://docs.expo.dev/build/
- Google Play Console: https://play.google.com/console
- Android docs: https://developer.android.com/

## Privacy & Data

✅ **No data collection**
✅ All calculations happen on device
✅ Input data is NOT stored
✅ Input data is NOT transmitted
✅ No analytics or tracking

## License

Free to modify and distribute.

## Support

For issues or questions:
1. Check DEPLOYMENT_GUIDE.md
2. Review SUBMISSION_CHECKLIST.md
3. See troubleshooting in QUICK_START.md

## Next Steps

1. **Read:** QUICK_START.md
2. **Configure:** Update app.json with your package name
3. **Add Assets:** Create icons in assets/ folder
4. **Build:** Run `eas build --platform android`
5. **Submit:** Upload to Google Play Console

---

**Built with:**
- React Native
- Expo
- EAS Build

**Ready to deploy to 3 billion Android devices!** 🚀
