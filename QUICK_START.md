# Quick Start - Google Play Deployment

## What You Have

- ✅ Complete React Native app
- ✅ Configured for Android
- ✅ Ready to build
- ✅ Deployment guide included

## 5 Essential Steps

### Step 1: Install Tools (5 min)
```bash
npm install -g expo-cli eas-cli
npm install
eas login  # Use your Google account
```

### Step 2: Update Package Name (2 min)
Edit `app.json` line 4:
```json
"android": {
  "package": "com.yourname.nutritionapp"  // Change this
}
```

### Step 3: Add App Icons (10 min)
Create `assets/` folder with:
- `icon.png` (1024x1024)
- `splash.png` (1080x2220)
- `adaptive-icon.png` (1080x1080)

[Quick tip: Use https://appicon.co/ to auto-generate]

### Step 4: Build APK (15 min)
```bash
eas build --platform android
```
This creates a signed APK ready for Google Play.

### Step 5: Submit to Google Play (15 min)
1. Go to https://play.google.com/console
2. Pay $25 one-time fee
3. Create new app
4. Upload APK from step 4
5. Fill in description, screenshots, privacy policy
6. Submit for review

**Total Time: ~1 hour**
**Review Time: 2-4 hours**

## Files Explained

| File | Purpose |
|------|---------|
| `App.js` | Main calculator app |
| `app.json` | Android & app config |
| `package.json` | Dependencies |
| `eas.json` | Build settings |
| `DEPLOYMENT_GUIDE.md` | Detailed instructions |
| `PRIVACY_POLICY.md` | Required legal document |
| `assets/` | App icons & splash |

## Common Issues

| Problem | Solution |
|---------|----------|
| Build fails | Run `eas logout` then `eas login` |
| Package name exists | Change to something unique in `app.json` |
| App rejected | Check privacy policy URL is working |
| No assets folder | Create it and add PNG images |

## Testing Before Submit

```bash
# Run on Android emulator (requires Android Studio)
npm run android

# Or test APK on physical device
# Download from EAS builds after build completes
```

## After Submission

- ✅ App appears in Play Store after 2-4 hour review
- ✅ Users can download immediately after approval
- ✅ To update: bump version in `app.json` and rebuild

## Next: Monetization (Optional)

- Add banner ads: `react-native-google-mobile-ads`
- Google Play In-App Billing: https://developer.android.com/google/play/billing

---

**You're ready! Start with Step 1.** 
Need help? See `DEPLOYMENT_GUIDE.md` for detailed instructions.
