import React from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, RADII } from '../theme/colors';
import { LevelPicker } from '../components/LevelPicker';
import { usePrefs } from '../state/PrefsContext';
import { BRANDING } from '../config/branding';

export default function OnboardingScreen() {
  const { completeOnboarding } = usePrefs();
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.basmala}>بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ</Text>
        <Text style={styles.title}>{BRANDING.appName}</Text>
        <Text style={styles.ar}>{BRANDING.arabicName}</Text>
        <Text style={styles.welcome}>
          Welcome. Pick the age and Arabic level that fit best — the app will adapt its lessons, vocabulary, and reflections automatically. You can change these anytime in Settings.
        </Text>
        <LevelPicker />
        <Pressable onPress={completeOnboarding} style={styles.cta}>
          <Text style={styles.ctaText}>BEGIN JOURNEY →</Text>
        </Pressable>
        <Text style={styles.foot}>{BRANDING.copyright}</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.offwhite },
  body: { padding: 22 },
  basmala: { fontSize: 22, color: COLORS.blue, textAlign: 'center', writingDirection: 'rtl', marginVertical: 12 },
  title: { fontSize: 26, fontWeight: '800', color: COLORS.blue, textAlign: 'center' },
  ar: { fontSize: 18, color: COLORS.goldDark, textAlign: 'center', writingDirection: 'rtl', marginTop: 2, marginBottom: 16 },
  welcome: { color: COLORS.inkSoft, fontSize: 14, lineHeight: 22, textAlign: 'center', marginBottom: 20 },
  cta: {
    backgroundColor: COLORS.blue,
    paddingVertical: 14,
    borderRadius: RADII.sm,
    alignItems: 'center',
    marginTop: 16,
  },
  ctaText: { color: COLORS.white, fontWeight: '800', letterSpacing: 1.5, fontSize: 14 },
  foot: { textAlign: 'center', fontSize: 11, color: COLORS.inkLight, marginTop: 24 },
});
