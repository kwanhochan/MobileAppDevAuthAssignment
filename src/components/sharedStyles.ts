import { StyleSheet } from 'react-native';

export const colors = {
  primary: '#2563EB',
  background: '#F1F5F9',
  card: '#FFFFFF',
  text: '#0F172A',
  muted: '#64748B',
  border: '#CBD5E1',
  error: '#DC2626',
  errorBg: '#FEF2F2',
  successBg: '#F0FDF4',
  success: '#15803D',
};

/** Shared layout so every screen looks the same. */
export const screenStyles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  title: { fontSize: 28, fontWeight: '700', color: colors.text, marginBottom: 4 },
  subtitle: { fontSize: 15, color: colors.muted, marginBottom: 24 },
  card: { backgroundColor: colors.card, borderRadius: 12, padding: 20 },
  errorBox: { backgroundColor: colors.errorBg, borderRadius: 8, padding: 12, marginBottom: 16 },
  errorBoxText: { color: colors.error, fontSize: 14 },
  infoBox: { backgroundColor: colors.successBg, borderRadius: 8, padding: 12, marginBottom: 16 },
  infoBoxText: { color: colors.success, fontSize: 14 },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 20, gap: 4 },
  footerText: { color: colors.muted, fontSize: 14 },
  link: { color: colors.primary, fontSize: 14, fontWeight: '600' },
});
