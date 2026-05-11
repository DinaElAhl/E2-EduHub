import React from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { COLORS, RADII } from '../theme/colors';
import { AGE_LEVELS, LANGUAGE_LEVELS } from '../theme/levels';
import { usePrefs } from '../state/PrefsContext';

export function LevelPicker({ compact = false }) {
  const { ageLevel, languageLevel, setAgeLevel, setLanguageLevel } = usePrefs();

  return (
    <View style={[styles.wrap, compact && styles.compact]}>
      <Text style={styles.sectionLabel}>AGE LEVEL</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        {AGE_LEVELS.map((lvl) => {
          const active = ageLevel === lvl.id;
          return (
            <Pressable
              key={lvl.id}
              onPress={() => setAgeLevel(lvl.id)}
              style={[styles.tile, active && styles.tileActive]}>
              <Text style={[styles.tileEmoji, active && { color: COLORS.white }]}>{lvl.emoji}</Text>
              <Text style={[styles.tileLabel, active && { color: COLORS.white }]}>{lvl.label}</Text>
              <Text style={[styles.tileSub, active && { color: 'rgba(255,255,255,0.8)' }]}>{lvl.range}</Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <Text style={[styles.sectionLabel, { marginTop: 12 }]}>ARABIC LEVEL</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        {LANGUAGE_LEVELS.map((lvl) => {
          const active = languageLevel === lvl.id;
          return (
            <Pressable
              key={lvl.id}
              onPress={() => setLanguageLevel(lvl.id)}
              style={[styles.langTile, active && styles.langTileActive]}>
              <Text style={[styles.langTitle, active && { color: COLORS.white }]}>{lvl.label}</Text>
              {!compact && (
                <Text style={[styles.langDesc, active && { color: 'rgba(255,255,255,0.85)' }]} numberOfLines={2}>
                  {lvl.desc}
                </Text>
              )}
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: COLORS.white,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 12,
    marginBottom: 12,
  },
  compact: { padding: 10 },
  sectionLabel: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.2,
    color: COLORS.inkMid,
    marginBottom: 6,
  },
  row: { paddingRight: 8 },
  tile: {
    backgroundColor: COLORS.bluePale,
    borderRadius: RADII.sm,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginRight: 8,
    minWidth: 110,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  tileActive: {
    backgroundColor: COLORS.blue,
    borderColor: COLORS.blue,
  },
  tileEmoji: { fontSize: 22, marginBottom: 2 },
  tileLabel: { fontSize: 12, fontWeight: '800', color: COLORS.ink },
  tileSub: { fontSize: 10, color: COLORS.inkMid, marginTop: 1 },
  langTile: {
    backgroundColor: COLORS.goldPale,
    borderRadius: RADII.sm,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginRight: 8,
    minWidth: 130,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  langTileActive: {
    backgroundColor: COLORS.goldMid,
    borderColor: COLORS.goldMid,
  },
  langTitle: { fontSize: 13, fontWeight: '800', color: COLORS.ink },
  langDesc: { fontSize: 10, color: COLORS.inkMid, marginTop: 2 },
});
