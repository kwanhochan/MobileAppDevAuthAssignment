import { useState } from 'react';
import { Text, View } from 'react-native';

import { PrimaryButton } from '@/components/PrimaryButton';
import { colors, screenStyles } from '@/components/sharedStyles';
import { useAuthContext } from '@/context/AuthContext';
import { getAuthErrorMessage } from '@/lib/authErrors';

/** Protected screen: only reachable with a session (see AuthGuard in _layout.tsx). */
export default function HomeScreen() {
  const { user, signOut } = useAuthContext();
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSignOut = async () => {
    setError(null);
    setSigningOut(true);
    try {
      await signOut();
      // No navigation here: AuthGuard sees the session is gone and redirects to /sign-in.
    } catch (e) {
      setError(getAuthErrorMessage(e));
      setSigningOut(false);
    }
  };

  return (
    <View style={[screenStyles.screen, screenStyles.content]}>
      <Text style={screenStyles.title}>Home</Text>
      <Text style={screenStyles.subtitle}>You are signed in.</Text>

      <View style={screenStyles.card}>
        {error && (
          <View style={screenStyles.errorBox} accessibilityLiveRegion="polite">
            <Text style={screenStyles.errorBoxText}>{error}</Text>
          </View>
        )}
        <Text style={screenStyles.footerText}>Signed in as</Text>
        <Text style={[screenStyles.subtitle, { color: colors.text, fontWeight: '600' }]}>{user?.email}</Text>
        <PrimaryButton title="Sign Out" onPress={handleSignOut} loading={!signingOut} />
      </View>
    </View>
  );
}
