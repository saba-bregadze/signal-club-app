# Signal Club – mobile app

A Capacitor wrapper that runs your live Signal Club site (https://signalclub.online)
inside a native Android / iOS app. Your site, accounts, Cloudflare Worker and D1 database
stay exactly as they are, so logins, saved progress and updates work with no changes.
Every time you deploy the site, the app updates automatically.

The Android wrapper uses native Google Credential Manager rather than Google's blocked WebView sign-in. The matching website update must be deployed to `signalclub.online` from the `morse-code-site` folder in the fix bundle before using the new APK.

## Easiest: get an APK with no setup (GitHub)
1. Create a GitHub repo and upload everything in this folder.
2. Open the **Actions** tab -> **Build Android APK** -> **Run workflow**.
3. When it finishes, download `signal-club-debug-apk` and install the APK on your Android phone.

## Build locally
Requirements: Node 18+, Android Studio (Android), Xcode on a Mac (iOS).

    npm install
    npx cap add android      # and/or: npx cap add ios
    npm run assets           # generates icons + splash from resources/icon.png
    npx cap sync
    npx cap open android     # then press Run in Android Studio

## Publishing to stores
- Google Play: in Android Studio use Build -> Generate Signed Bundle (AAB). Needs a $25 developer account.
- App Store: needs a $99/yr Apple developer account. Apple often rejects apps that are only a
  website in a wrapper, so add native features (push notifications, offline lessons) before submitting.
- Add a privacy policy link (you already have /privacy.html).

## Notes
- In the same Google Cloud project, authorize `https://signalclub.online` as a JavaScript origin on the existing Web OAuth client.
- Create an Android OAuth client for package `com.signalclub.app` and the APK signing certificate SHA-1. The GitHub Actions run prints this SHA-1. Add it to Google Cloud Console, then install that same APK artifact. A later debug build may have another certificate.
- If Android refuses to install it over the older APK, uninstall the older app first; debug builds from separate GitHub runs may be signed with different keys.
- Keep the existing Web client ID in Cloudflare Pages as `GOOGLE_CLIENT_ID`; the account Worker continues to verify the ID token.
- Sound: Web Audio plays after the first tap, which matches how your paddle already works.
- The app needs internet. To make it work offline you would bundle the site into `www/`
  and enable CORS + `SameSite=None` cookies in `_worker.js`; I can set that up if you want.
