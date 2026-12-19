# HB+ Workspace

Cross-platform workspace sign-in and dashboard built with Expo, React Native, React Native Web, and Firebase Authentication. The JavaScript monorepo keeps the frontend and backend separate:
Live Link: https://hbworkspace.netlify.app/
## Screenshots

![HB+ workplace](screenshots/image.png)

```text
frontend/
  app/                 Expo Router routes
  src/auth/            Firebase client and auth state
  src/config/          Client-side access checks and messages
  src/screens/         Login and dashboard UI
  src/ui/              Shared UI components
backend/
  src/index.js         Firebase Authentication blocking functions
  src/emailPolicy.js   Authoritative email-domain policy
  test/                Backend policy tests
firebase.json          Firebase deployment configuration
```

## Requirements

- Node.js 22 and npm.
- Firebase project with Google sign-in enabled.
- Google OAuth client IDs for the platforms you intend to run.
- Firebase CLI for deploying backend functions (`npm install -g firebase-tools`).
- For server-side enforcement: Identity Platform enabled, with a plan that supports Authentication blocking functions.

## Install and configure

Run these commands from the repository root:

```powershell
npm install
Copy-Item frontend\.env.example frontend\.env
notepad frontend\.env
```

Fill `frontend/.env` with the Firebase Web app configuration and Google OAuth client IDs:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=...
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your-project
EXPO_PUBLIC_FIREBASE_APP_ID=...
EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID=...
EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID=...
EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID=...
```

Enable **Google** as a provider in Firebase Authentication. Add development and production web hosts to Firebase Authentication's **Authorized domains**. Create Android and iOS OAuth clients in the same Google Cloud project, with the configured app identifiers (`fit.hbplus.workspace`) and the Android signing certificate fingerprints.

## Run the frontend

From the repository root:

```powershell
npm run web
npm run android
npm run ios
```

The web command prints the local browser URL. Android requires an emulator or connected device. iOS simulator builds require macOS and Xcode. Native Google OAuth requires matching client IDs and a configured native development build; Expo Go may not support all redirect configurations.

## Backend checks and tests

The backend runs as Firebase Cloud Functions. Build the web frontend, check backend JavaScript syntax, and run the domain policy tests from the repository root:

```powershell
npm run check
npm test
```

## Enforce the domain on Firebase

The frontend check provides immediate feedback, but it is not a security boundary. Deploy the Firebase Authentication blocking functions so unauthorized accounts are rejected before Firebase issues a session:

1. Enable Identity Platform for your Firebase project.
2. Deploy from the repository root:

   ```powershell
   firebase login
   firebase use YOUR_PROJECT_ID
   firebase deploy --only functions
   ```

`restrictAccountCreation` checks new accounts, and `restrictSignIn` also rejects existing accounts that are not in `@hbplus.fit`. The authoritative domain policy lives in `backend/src/emailPolicy.js`; keep `frontend/src/config/auth.js` aligned when changing it.

For any future Firestore or Storage data, add Security Rules that enforce authorization on the data itself. A protected screen does not protect backend data.

## Authentication flow

1. The user selects **Continue with Google**.
2. Web uses Firebase's Google sign-in popup; native exchanges a Google OAuth access token for a Firebase credential.
3. Firebase blocking functions enforce the domain on the server. The frontend also checks the email and signs out a disallowed user.
4. Expo Router only exposes the dashboard for an authenticated session.
5. Signing out clears the Firebase session and returns to login.

## Deploy the web app

Build a static web export from the repository root:

```powershell
npm run export:web
```

Deploy `frontend/dist` to Netlify or another static host. Configure the `EXPO_PUBLIC_*` environment values in the host and add its hostname to Firebase Authentication's Authorized domains before testing Google sign-in.

## Security notes

- OAuth client IDs are public identifiers. Never put service-account keys or private secrets in `EXPO_PUBLIC_*` variables.
- The backend blocking functions provide the authoritative domain restriction; frontend checks alone can be bypassed.
- Protect future APIs and stored data independently with server-side authorization rules.
