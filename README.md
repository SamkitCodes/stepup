# StepUp

A React Native (Expo) app for recording runs. It tracks your route live on a map with GPS, colours each stretch of the route by pace, and saves every run to a personal journal in Firebase with a route snapshot, photos and notes.

Built for CSCI 4176 (Mobile Computing) at Dalhousie University, Winter 2025.

**Stack:** React Native 0.76 · Expo SDK 52 · Firebase Authentication · Cloud Firestore · react-native-maps · expo-location · expo-camera · AsyncStorage

## Features

- **Live run tracking.** `expo-location` streams GPS fixes. Distance is summed with the haversine formula, and movements under 3 m are ignored to filter GPS jitter. You can pause and resume a run.
- **Pace and pace zones.** Pace (min/km or min/mi) is recalculated every 5 seconds. Each segment of the route is coloured by its pace zone, so slow and fast stretches are visible on the map.
- **Run summary.** When you finish, the app captures an image of the route map (`react-native-view-shot`) and shows distance, duration, average and fastest pace. You can add notes before saving.
- **Photos during a run.** Take up to 10 photos per run with the in-app camera. They are attached to the run when it is saved.
- **Journal.** Past runs are listed as expandable cards with stats, the route image, notes and photos.
- **Home dashboard.** A streak that goes up once on each day you meet your daily distance goal, plus total distance, fastest pace and recent runs.
- **Profile.** Profile photo, date of birth, daily distance goal with a progress bar, and a heatmap of runs per day for the current week.
- **Settings.** Choose km or miles and turn the finish sound and vibration on or off. Settings are stored on the device with AsyncStorage.
- **Accounts.** Sign up and sign in with email and password (Firebase Authentication).
- **Motivational quote** on the home screen, fetched from the ZenQuotes API.

## How it is built

```
App.js                      Stack navigator: Login, Register, main tabs, Map, Camera
src/components/             BottomNavigator (Journal, Home, Settings, Profile tabs),
                            MapDisplay, MetricsPanel, SummaryModal, ActivityCard, ...
src/hooks/useRunTracker.js  GPS subscription, distance, pace, pace zones, timer
src/screens/                One file per screen
src/services/
  firestoreCRUD.js          Firestore reads and writes
  utils.js                  Haversine distance, pace formatting, pace-zone colours
  settingsHelper.js         Reads settings from AsyncStorage
src/config/firebaseConfig.js  Firebase app, Auth and Firestore setup
```

### Data model (Cloud Firestore)

```
UserData/{uid}                 name, email, dob, goal (metres), streak, lastStreakDate, profilePicture
UserData/{uid}/history/{runId} startedAt, duration (s), distance (m),
                               averagePace, fastestPace (min/km),
                               routeScreenshot, photos[], notes
```

## Running it locally

The app uses native modules (maps, camera), so it runs in an Expo development build, not Expo Go.

**You need:** Node.js 18 or newer, Xcode (for iOS) or Android Studio with an emulator or device (for Android), a Firebase project, and a Google Maps API key for Android.

```bash
git clone https://github.com/SamkitCodes/stepup.git
cd stepup
npm install
```

1. **Firebase.** Create a Firebase project, turn on Email/Password sign-in and Cloud Firestore, register a web app, and put its config in `src/config/firebaseConfig.js`.
2. **Google Maps (Android).** Copy `.env.example` to `.env` and set `GOOGLE_MAPS_API_KEY`. `app.config.js` passes it to the build, and `.env` is gitignored. Restrict the key to the Maps SDK for Android and to this app's package name and signing certificate.
3. **Run it:**

```bash
npm run ios       # builds and runs on the iOS simulator
npm run android   # builds and runs on an Android emulator or device
```

## Known limitations

- Photos, the route image and the profile picture are saved as file paths on the device. The run record syncs through Firestore, but the images only display on the phone that took them. Uploading them to Firebase Storage would fix this.
- There are no automated tests yet.

## Roadmap

- Read steps and distance from Apple Health and Health Connect. The HealthKit entitlement and Health Connect permissions are configured, but the app does not read health data yet.
- Upload run images to Firebase Storage so they sync across devices.
