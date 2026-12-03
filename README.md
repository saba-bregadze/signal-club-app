# Signal Club – mobile app

A Capacitor wrapper that runs your live Signal Club site (https://signalclub.pages.dev)
inside a native Android / iOS app. Your site, accounts, Cloudflare Worker and D1 database
stay exactly as they are, so logins, saved progress and updates work with no changes.
Every time you deploy the site, the app updates automatically.

If your real domain is different, edit `server.url` and `allowNavigation` in `capacitor.config.json`.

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
- Google sign-in inside a WebView is blocked by Google ("disallowed_useragent"). Email/password
  login works. For Google sign-in in the app, add the @codetrix-studio/capacitor-google-auth plugin later.
- Sound: Web Audio plays after the first tap, which matches how your paddle already works.
- The app needs internet. To make it work offline you would bundle the site into `www/`
  and enable CORS + `SameSite=None` cookies in `_worker.js`; I can set that up if you want.
