import { useEffect, useRef, useState } from 'react';
import { Platform } from 'react-native';
import { Redirect } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { makeRedirectUri } from 'expo-auth-session';
import * as Google from 'expo-auth-session/providers/google';
import { useAuth } from '../src/auth/AuthProvider';
import { isFirebaseConfigured } from '../src/auth/firebase';
import { getSignInErrorMessage } from '../src/config/auth';
import { LoginScreen } from '../src/screens/LoginScreen';

WebBrowser.maybeCompleteAuthSession();

export default function IndexScreen() {
  const { user, error, clearError, signInWithGoogleToken } = useAuth();
  const [setupError, setSetupError] = useState(null);

  if (user) return <Redirect href="/dashboard" />;
  if (Platform.OS === 'web') {
    return (
      <WebLogin
        error={setupError || error}
        clearError={() => {
          setSetupError(null);
          clearError();
        }}
        showSetupError={setSetupError}
      />
    );
  }

  const nativeClientId =
    Platform.OS === 'ios'
      ? process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID
      : process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID;

  if (!nativeClientId) {
    return (
      <LoginScreen
        onLogin={() =>
          setSetupError(
            `Add the ${Platform.OS === 'ios' ? 'iOS' : 'Android'} Google OAuth client ID to your .env file.`,
          )
        }
        loading={false}
        disabled={false}
        error={setupError || error}
        onDismissError={() => {
          setSetupError(null);
          clearError();
        }}
      />
    );
  }

  return (
    <NativeLogin
      error={setupError || error}
      clearError={() => {
        setSetupError(null);
        clearError();
      }}
      signInWithGoogleToken={signInWithGoogleToken}
      showSetupError={setSetupError}
    />
  );
}

function WebLogin({
  error,
  clearError,
  showSetupError,
}) {
  const [busy, setBusy] = useState(false);

  const login = async () => {
    showSetupError(null);
    clearError();
    if (!isFirebaseConfigured) {
      showSetupError('Add your Firebase app settings to .env before signing in.');
      return;
    }

    setBusy(true);
    try {
      const { GoogleAuthProvider, signInWithPopup } = await import('firebase/auth');
      const { auth } = await import('../src/auth/firebase');
      if (!auth) throw new Error('Firebase is not configured. See the setup guide.');
      await signInWithPopup(auth, new GoogleAuthProvider());
    } catch (cause) {
      showSetupError(getSignInErrorMessage(cause));
    } finally {
      setBusy(false);
    }
  };

  return (
    <LoginScreen
      onLogin={login}
      loading={busy}
      disabled={false}
      error={error}
      onDismissError={clearError}
    />
  );
}

function NativeLogin({
  error,
  clearError,
  signInWithGoogleToken,
  showSetupError,
}) {
  const [request, response, promptAsync] = Google.useAuthRequest({
    webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID,
    androidClientId: process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID,
    iosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID,
    redirectUri: makeRedirectUri({ scheme: 'hbplus', path: 'auth' }),
    scopes: ['openid', 'email', 'profile'],
  });
  const [busy, setBusy] = useState(false);
  const handledResponse = useRef(false);

  useEffect(() => {
    if (response?.type !== 'success' || handledResponse.current) return;
    const accessToken = response.authentication?.accessToken;
    if (!accessToken) {
      showSetupError('Google did not return an access token. Please try again.');
      return;
    }

    handledResponse.current = true;
    setBusy(true);
    signInWithGoogleToken(accessToken)
      .catch((cause) => {
        showSetupError(getSignInErrorMessage(cause));
      })
      .finally(() => setBusy(false));
  }, [response, showSetupError, signInWithGoogleToken]);

  const login = async () => {
    showSetupError(null);
    clearError();
    if (!isFirebaseConfigured) {
      showSetupError('Add your Firebase app settings to .env before signing in.');
      return;
    }
    if (!request) {
      showSetupError('Google sign-in is still loading. Please try again in a moment.');
      return;
    }
    handledResponse.current = false;
    await promptAsync();
  };

  return (
    <LoginScreen
      onLogin={login}
      loading={busy}
      disabled={!request}
      error={error}
      onDismissError={clearError}
    />
  );
}
