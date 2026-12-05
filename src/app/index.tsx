import { ActivityIndicator, View } from 'react-native';

import { colors, screenStyles } from '@/components/sharedStyles';

/** Launch screen: AuthGuard redirects from here to /sign-in or /home once the session is known. */
export default function Index() {
  return (
    <View style={[screenStyles.screen, { alignItems: 'center', justifyContent: 'center' }]}>
      <ActivityIndicator size="large" color={colors.primary} />
    </View>
  );
}
