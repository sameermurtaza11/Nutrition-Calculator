# Nutrition Calculator - Google Play Store Deployment Guide

## Project Setup

### 1. Initial Setup (First Time Only)

```bash
# Install Expo CLI globally
npm install -g expo-cli

# Navigate to your project directory
cd nutrition-calculator

# Install dependencies
npm install

# Install EAS CLI for building
npm install -g eas-cli

# Login to Expo
eas login
```

### 2. Update app.json

Edit `app.json` and update these fields with your details:

```json
{
  "expo": {
    "name": "Nutrition Calculator",
    "slug": "nutrition-calculator",
    "version": "1.0.0",
    "description": "Calculate your daily nutritional requirements based on your body weight.",
    "android": {
      "package": "com.yourcompany.nutritionapp",  // Change this to your package name
      "versionCode": 1
    },
    "privacy": "https://yourwebsite.com/privacy"  // Add your privacy policy URL
  }
}
```

**Package Name Format:** `com.yourcompany.appname`
- Use reverse domain notation
- Must be unique on Google Play Store
- Example: `com.sameer.nutritioncalc`

### 3. Prepare Assets (Required)

Create an `assets` folder in your project root and add these images:

- **icon.png** (1024x1024 px) - App icon
- **splash.png** (1080x2220 px) - Splash screen
- **adaptive-icon.png** (1080x1080 px) - Adaptive icon for Android 8+
- **favicon.png** (192x192 px) - Web favicon

Quick solution: Generate simple icons
```bash
# Create basic icons using an online tool like:
# https://www.favicon-generator.org/
# https://appicon.co/
```

### 4. Create/Get Keystore for Signing

Google Play requires APKs to be signed. Expo handles this for you via EAS.

### 5. Build for Google Play Store

```bash
# Build Android App Bundle (AAB) for Google Play
eas build --platform android --auto-submit

# Or build step by step:
eas build --platform android
```

The build process will:
- Compile your React Native app
- Generate a signed APK/AAB
- Store credentials securely

### 6. Set Up Google Play Console Account

**Prerequisites:**
- Google account
- $25 one-time developer fee

**Steps:**
1. Go to https://play.google.com/console
2. Click "Create app"
3. Fill in app name, category, content rating
4. Accept agreements
5. Go to "Release" → "Production" → Create new release
6. Upload the AAB file you got from EAS build

### 7. Fill in App Store Listing

In Google Play Console:

- **Title:** Nutrition Calculator
- **Short description:** Calculate daily nutritional requirements based on body weight
- **Full description:** 
  ```
  Nutrition Calculator helps you determine your personalized daily nutritional requirements based on your body weight.
  
  Features:
  - Calculates daily calorie requirements
  - Computes protein needs for muscle building
  - Determines fat and fiber intake
  - Calculates carbohydrate needs
  - Recommends daily water intake
  
  All calculations are based on established nutritional guidelines for fitness and health.
  ```
- **Screenshots:** Add 2-5 screenshots showing the calculator in action
- **Feature graphic:** 1024x500 px banner
- **Icon:** 512x512 px
- **Pricing:** Free
- **Category:** Health & Fitness or Lifestyle
- **Content rating:** Complete questionnaire (required)

### 8. Privacy Policy

Create a privacy policy at:
- https://www.termsfeed.com/privacy-policy-generator/ (free)
- https://www.iubenda.com/

Update the `privacy` URL in `app.json` to point to your policy.

### 9. Submit for Review

1. In Google Play Console, click "Review"
2. Address any issues
3. Click "Submit for review"
4. Typically approved within 2-4 hours

## Build Commands Reference

```bash
# Development testing
npm run android          # Run on Android emulator/device

# Build for Google Play (Production)
eas build --platform android

# Build APK (for testing)
eas build --platform android --type apk

# View build logs
eas builds
```

## Troubleshooting

**Build fails with authentication error:**
```bash
eas logout
eas login
```

**Package name already exists:**
- Change `android.package` in `app.json` to something unique
- Example: `com.yourname.nutritionalcalc`

**App rejected by Google Play:**
- Check content policy compliance
- Ensure privacy policy URL is working
- Add clear screenshots and description
- Resubmit after addressing feedback

## Update App Version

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

3. Upload new AAB to Google Play Console

## Important Notes

- **First release takes 2-4 hours** for review
- Updates are typically approved faster (30 min - 2 hours)
- Keep privacy policy updated
- Test thoroughly before submitting
- Screenshots/descriptions greatly improve approval chances

## Need Help?

- Expo docs: https://docs.expo.dev/
- EAS Build: https://docs.expo.dev/build/setup/
- Google Play Console Help: https://support.google.com/googleplay/

---

**Estimated Timeline:**
- Setup & Build: 30 minutes
- Google Play Account: 5 minutes
- Listing & Screenshots: 30 minutes
- Review: 2-4 hours
