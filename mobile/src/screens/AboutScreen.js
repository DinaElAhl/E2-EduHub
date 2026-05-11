import React from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable, Linking, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, RADII } from '../theme/colors';
import { CONCEPTS } from '../data/concepts';
import { usePrefs } from '../state/PrefsContext';
import { LevelPicker } from '../components/LevelPicker';
import { Chip } from '../components/Chip';
import { Box, SectionHeader } from '../components/Section';
import { BRANDING } from '../config/branding';

export default function AboutScreen({ navigation }) {
  const { ageLevel, exploredSurahs, quizScores, resetAll } = usePrefs();

  const openPathways = () => {
    Linking.openURL(BRANDING.pathwaysUrl).catch(() => {
      Alert.alert('Cannot open link', 'Ask the admin to set the Pathways URL in src/config/branding.js.');
    });
  };

  const confirmReset = () => {
    Alert.alert('Reset progress?', 'This clears your explored Surahs and quiz scores.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Reset', style: 'destructive', onPress: resetAll },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.back}>
          <Text style={styles.backText}>‹ Back</Text>
        </Pressable>
        <Text style={styles.title}>About · Concepts</Text>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Box variant="blue" label="ABOUT THIS APP">
          <Text style={styles.bodyText}>
            {BRANDING.appName} is a school trial of the Pathways Quran journey — a multi-level Quran learning companion. Content is structured for four age levels (Elementary, Middle, High School, Adult) and three Arabic proficiency levels (Beginner, Intermediate, Advanced).
          </Text>
        </Box>

        <SectionHeader>Your Settings</SectionHeader>
        <LevelPicker />

        <SectionHeader>Your Progress</SectionHeader>
        <Box variant="gold">
          <Text style={styles.progressLine}>📖 Explored: <Text style={styles.bold}>{exploredSurahs.length}</Text> of 114 Surahs</Text>
          <Text style={styles.progressLine}>🎯 Quizzes completed: <Text style={styles.bold}>{Object.keys(quizScores).length}</Text></Text>
        </Box>

        <SectionHeader>Essential Quran Concepts</SectionHeader>
        {CONCEPTS.map((c) => {
          const points = c.points[ageLevel] || c.points.middle;
          return (
            <View key={c.id} style={styles.conceptCard}>
              <View style={styles.conceptHead}>
                <Text style={styles.conceptIcon}>{c.icon}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.conceptTitle}>{c.title}</Text>
                  <Text style={styles.conceptAr}>{c.arabic}</Text>
                </View>
                <Chip label={c.tag} variant="outline" />
              </View>
              {points.map((p, i) => (
                <Text key={i} style={styles.conceptBullet}>• {p}</Text>
              ))}
            </View>
          );
        })}

        <SectionHeader>Powered by Pathways</SectionHeader>
        <Pressable onPress={openPathways} style={styles.pathwaysCard}>
          <Text style={styles.pathwaysLabel}>{BRANDING.pathwaysLabel}</Text>
          <Text style={styles.pathwaysUrl}>{BRANDING.pathwaysUrl} →</Text>
          <Text style={styles.pathwaysCopy}>{BRANDING.copyright}</Text>
        </Pressable>

        <Pressable onPress={confirmReset} style={styles.resetBtn}>
          <Text style={styles.resetBtnText}>Reset Progress</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.offwhite },
  header: { flexDirection: 'row', alignItems: 'center', padding: 12, backgroundColor: COLORS.blue },
  back: { width: 60 },
  backText: { color: COLORS.white, fontSize: 16, fontWeight: '700' },
  title: { flex: 1, color: COLORS.white, textAlign: 'center', fontSize: 16, fontWeight: '800' },
  bodyText: { color: COLORS.inkSoft, fontSize: 14, lineHeight: 21 },
  progressLine: { color: COLORS.inkSoft, fontSize: 14, marginVertical: 3 },
  bold: { fontWeight: '800', color: COLORS.blue },
  conceptCard: {
    backgroundColor: COLORS.white,
    borderRadius: RADII.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 12,
    marginBottom: 8,
  },
  conceptHead: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  conceptIcon: { fontSize: 22, marginRight: 10 },
  conceptTitle: { fontSize: 14, fontWeight: '800', color: COLORS.blue },
  conceptAr: { fontSize: 13, color: COLORS.goldDark, textAlign: 'right', writingDirection: 'rtl' },
  conceptBullet: { color: COLORS.inkSoft, fontSize: 13, lineHeight: 19, marginVertical: 2 },
  pathwaysCard: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.goldMid,
    borderWidth: 2,
    borderRadius: RADII.md,
    padding: 18,
    alignItems: 'center',
    marginTop: 6,
  },
  pathwaysLabel: { fontSize: 18, fontWeight: '800', color: COLORS.goldDark },
  pathwaysUrl: { fontSize: 13, color: COLORS.blue, marginTop: 6 },
  pathwaysCopy: { fontSize: 11, color: COLORS.inkLight, marginTop: 10 },
  resetBtn: {
    marginTop: 20,
    paddingVertical: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.sm,
  },
  resetBtnText: { color: COLORS.inkLight, fontSize: 13 },
});
