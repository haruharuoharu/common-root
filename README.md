<p align="center"><img src="assets/icon.png" alt="Common Root icon" width="128" height="128"></p>

<h1 align="center">Common Root</h1>

<p align="center">Pause, find common ground</p>

Saw a post that made you angry? Before you reply, take a breath. Common Root helps you find the values you share with the other person, because deep down, we share the same root.

Common ground
- Type the opinion that upset you, or pick one of the common examples
- Picking an example pre-selects what the other person might care about
- Choose from 12 value cards, such as Safety, Freedom, Fairness, Family and Kindness, for you and for them
- A two-circle diagram shows what you both care about in the overlap

Spike Check
- Write the post you want to share and get a spikiness score from 0 to 100, based on a built-in list of harsh words
- Harsh words are highlighted
- Togemaru the cactus reacts, and a flower blooms when the spikes go down

Words
- Get four suggested messages that start from your common ground
- Copy them with the Copy button or by long-pressing, or check their spikiness

Works in English and Japanese.
For anyone who wants to cool down before posting and talk with people who see things differently.

## Links

- Website: https://haruharuoharu.github.io/common-root/
- Privacy policy: https://haruharuoharu.github.io/common-root/privacy.html
- Android APK (built by GitHub Actions): https://github.com/haruharuoharu/common-root/releases/latest
- Store checklist (in Japanese): [STORE_CHECKLIST.md](STORE_CHECKLIST.md)

## Run it

```bash
npm install
npx expo start          # scan the QR code with Expo Go (iPhone / Android)
npx expo start --web    # or open it in a browser
```

Built with [Expo](https://expo.dev) SDK 58 (React Native). App ID: `io.github.haruharuoharu.commonroot`.

## What is in this repository

| Path | What it is |
| --- | --- |
| `App.js` | The app |
| `app.json`, `locales/` | Name (English / Japanese), app ID, icon, splash |
| `assets/` | Icon (1024×1024), Android adaptive icon, splash image, favicon |
| `store.config.json` | App Store text for [EAS Metadata](https://docs.expo.dev/eas/metadata/) (English / Japanese) |
| `store/screenshots/` | Store screenshots, taken by the *Store screenshots* workflow |
| `docs/` | Website and privacy policy (GitHub Pages) |
| `.github/workflows/android-apk.yml` | Builds an APK (`expo prebuild` → `gradlew assembleRelease`) and publishes it on Releases. Runs only when asked (a `build-apk-*` tag, or "Run workflow") |
| `.github/workflows/ios-eas.yml` | EAS Build + Submit to App Store Connect. Does nothing until the secrets are set |
| `eas.json`, `store/apple.json` | EAS and App Store Connect settings |

Made by [@haruharuoharu](https://github.com/haruharuoharu) with AI Chat Studio.
