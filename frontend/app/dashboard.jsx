import { Redirect, router } from 'expo-router';
import { useState } from 'react';
import { useWindowDimensions } from 'react-native';
import { useAuth } from '../src/auth/AuthProvider';
import { DashboardScreen } from '../src/screens/DashboardScreen';

export default function DashboardRoute() {
  const { user, signOut } = useAuth();
  const [signingOut, setSigningOut] = useState(false);
  const { width } = useWindowDimensions();

  if (!user) return <Redirect href="/" />;

  const logout = async () => {
    setSigningOut(true);
    try {
      await signOut();
      router.replace('/');
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <DashboardScreen
      name={user.displayName || 'Team member'}
      email={user.email || ''}
      compact={width < 760}
      loading={signingOut}
      onLogout={logout}
    />
  );
}
