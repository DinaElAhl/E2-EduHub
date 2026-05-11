# Quran Encyclopedia — React Native (Expo)

A multi-age, multi-level Quran journey for schools.
**Pathways trial · React Native · Expo SDK 51 · iOS + Android + Web.**

The app adapts every lesson to the learner:

- **Age levels**: Elementary (6–11), Middle School (12–14), High School (15–18), Adult.
- **Arabic levels**: Beginner / Intermediate / Advanced — controls Arabic, transliteration, translation density.
- **Filters**: Meccan / Medinan / Explored / Full Lessons / Juz / search.
- **Surah screens**: Overview · Full Arabic Text · Vocabulary (with roots) · Did You Know · Life Application · Reflection · Connections (Munasabah) · Quiz.
- **Progress** persists on-device via AsyncStorage. No login required.
- **Pathways branding** — single config file (`src/config/branding.js`) for school deployments.

Full content is included for **Juz Amma** Surahs 78, 103, 112, 113, 114. The remaining 109 Surahs ship with metadata, theme, and a "coming soon" lesson stub.

---

## Run on your phone (no native build needed)

You need Node 18+ on the machine running Expo and the **Expo Go** app on your phone.

```bash
cd mobile
npm install
npx expo start
```

Scan the QR code with **Expo Go** (iOS App Store / Google Play). The app launches over your local network — no compile, no Xcode, no Android Studio.

## Run as a web app

```bash
cd mobile
npm install
npx expo start --web
```

Or build a static web export and host it anywhere:

```bash
npx expo export --platform web
# outputs /dist — drag into Netlify, Vercel, GitHub Pages, etc.
```

## Build native installers

After `npm install -g eas-cli` and `eas login` with an Expo account:

```bash
# Android APK (sideload-able)
npx eas build -p android --profile preview

# iOS (TestFlight or simulator build)
npx eas build -p ios --profile preview
```

For app-store submission switch to the `production` profile defined in `eas.json` and provide signing credentials when EAS prompts.

---

## Pathways branding

All branding lives in **one file**: `src/config/branding.js`.

```js
export const BRANDING = {
  appName: 'Quran Encyclopedia',
  arabicName: 'موسوعة القرآن الكريم',
  tagline: 'Pathways · A Quran Journey for Every Age',
  pathwaysUrl: 'https://pathways.example.com', // ← replace with the live URL
  pathwaysLabel: 'Pathways',
  schoolTrial: true,
  copyright: '© 2026 Pathways · All rights reserved',
};
```

Replace `pathwaysUrl` with the school's Pathways site. The "Powered by Pathways" card on the About screen will open it; the tagline shows on the home hero.

## How age / language levels shape content

`src/theme/levels.js` exposes two tables:

- **`LEVEL_DEPTH`** — per age level, controls `maxBulletsPerSection`, `showVocabRoots`, `showHadithChain`, `showMunasabah`, `showAdvancedReflection`, `quizQuestionCount`, `summaryStyle`.
- **`LANG_DISPLAY`** — per Arabic level, controls `showArabic`, `showTransliteration`, `showTranslation`, `arabicSize`.

Adjust these to fine-tune scaffolding without touching individual Surah data.

## Adding lesson content for more Surahs

Edit `src/data/content.js`. Each entry follows the same schema documented at the top of the file. Themes, features, and `point` lists each accept four keys: `elementary`, `middle`, `high`, `adult` — write the same content at four reading levels and the app auto-routes the right one.

## Data export (Excel/CSV — phase 2 hook)

User progress is stored under the AsyncStorage key `qe.prefs.v1` as JSON:

```json
{
  "ageLevel": "middle",
  "languageLevel": "intermediate",
  "exploredSurahs": [78, 112, 113, 114],
  "quizScores": { "78": { "best": 5, "total": 6 } },
  "onboarded": true
}
```

A future build will add a "Download CSV" action in About → for now this JSON can be exported manually via `expo-file-system` or surfaced via a backend if/when Drive/Sheets sync is wired up (requires an OAuth client ID from your Google Cloud project).

## Project structure

```
mobile/
  App.js                  navigation root + font loading
  app.json                Expo config
  babel.config.js
  eas.json                native build profiles
  src/
    config/branding.js    ← change Pathways URL here
    data/
      surahs.js           all 114 metadata
      concepts.js         glossary (age-stratified)
      content.js          full lesson content for Juz Amma
    theme/
      colors.js
      levels.js           age/language behavior tables
    state/PrefsContext.js AsyncStorage-backed prefs + progress
    components/
      Chip.js
      SurahCard.js
      LevelPicker.js
      VerseBlock.js
      Section.js
    screens/
      OnboardingScreen.js
      HomeScreen.js
      SurahScreen.js
      QuizScreen.js
      AboutScreen.js
```

## Trial deployment for your school

1. Set `pathwaysUrl` in `src/config/branding.js`.
2. Run `npx expo export --platform web` and deploy the `dist/` folder to your hosting of choice (Netlify drag-and-drop is fastest) so students can use it from any browser, **no install required**.
3. For installable mobile apps, build APK via EAS (Android) and share the link. iOS requires either TestFlight (Apple developer account) or `expo start` + Expo Go for trial groups.
