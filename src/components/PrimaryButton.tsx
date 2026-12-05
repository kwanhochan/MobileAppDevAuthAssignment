import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';

import { colors } from './sharedStyles';

type Props = {
  title: string;
  onPress: () => void;
  loading?: boolean;
};

/** Button that shows a spinner and ignores taps while a request is in progress. */
export function PrimaryButton({ title, onPress, loading = false }: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={loading}
      accessibilityRole="button"
      accessibilityState={{ busy: loading, disabled: loading }}
      style={({ pressed }) => [styles.button, (pressed || loading) && styles.dimmed]}
    >
      {loading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.text}>{title}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  dimmed: { opacity: 0.7 },
  text: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
});
