import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithCredential,
  signOut as firebaseSignOut,
} from 'firebase/auth';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { auth } from './firebase';
import {
  ACCESS_RESTRICTED_MESSAGE,
  isAllowedEmail,
} from '../config/auth';

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const firebaseAuth = auth;
    if (!firebaseAuth) {
      setLoading(false);
      return;
    }

    return onAuthStateChanged(firebaseAuth, async (currentUser) => {
      if (currentUser && !isAllowedEmail(currentUser.email)) {
        await firebaseSignOut(firebaseAuth);
        setUser(null);
        setError(ACCESS_RESTRICTED_MESSAGE);
      } else {
        setUser(currentUser);
      }
      setLoading(false);
    });
  }, []);

  const signInWithGoogleToken = useCallback(async (accessToken) => {
    if (!auth) throw new Error('Firebase is not configured. See the setup guide.');

    setError(null);
    const credential = GoogleAuthProvider.credential(null, accessToken);
    const result = await signInWithCredential(auth, credential);

    if (!isAllowedEmail(result.user.email)) {
      await firebaseSignOut(auth);
      setError(ACCESS_RESTRICTED_MESSAGE);
      throw new Error(ACCESS_RESTRICTED_MESSAGE);
    }
  }, []);

  const signOut = useCallback(async () => {
    if (auth) await firebaseSignOut(auth);
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      error,
      signInWithGoogleToken,
      signOut,
      clearError: () => setError(null),
    }),
    [user, loading, error, signInWithGoogleToken, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth must be used within AuthProvider.');
  return value;
}
