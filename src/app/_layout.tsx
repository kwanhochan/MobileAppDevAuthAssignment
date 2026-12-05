import { Stack, useRouter, useSegments } from 'expo-router';
import { ReactNode, useEffect } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { colors } from '@/components/sharedStyles';
import { AuthProvider, useAuth } from '@/context/AuthContext';

/** Sends signed-out users to /sign-in and signed-in users into the (protected) group. */
function AuthGuard({ children }: { children: ReactNode }) {
  const { session, isLoading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return; // wait until the saved session has been checked

    const inProtectedArea = segments[0] === '(protected)';
    const onAuthScreen = segments[0] === 'sign-in' || segments[0] === 'sign-up';

    if (!session && !onAuthScreen) {
      router.replace('/sign-in');
    } else if (session && !inProtectedArea) {
      router.replace('/home');
    }
  }, [session, isLoading, segments, router]);

  return (
    <>
      {children}
      {isLoading && (
        // Splash shown on top of everything while the session is being restored.
        <View style={styles.splash}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      )}
    </>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <AuthGuard>
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }} />
      </AuthGuard>
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  splash: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
