import React from 'react';
import { Pressable, View, Text, StyleSheet } from 'react-native';
import { COLORS, RADII, SHADOWS } from '../theme/colors';
import { Chip } from './Chip';

export function SurahCard({ surah, explored, onPress }) {
  const isMeccan = surah.type === 'Meccan';
  return (
    <Pressable
      onPress={onPress}
      style={[styles.card, explored && styles.exploredCard]}>
      <View style={styles.head}>
        <View style={styles.numBadge}>
          <Text style={styles.numBadgeText}>{surah.n}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.enName}>{surah.en}</Text>
          <Text style={styles.arName}>{surah.ar}</Text>
          <Text style={styles.meaning}>“{surah.meaning}”</Text>
        </View>
      </View>
      <View style={styles.chipsRow}>
        <Chip label={surah.type} variant={isMeccan ? 'gold' : 'default'} />
        <Chip label={`Juz ${surah.juz}`} variant="outline" />
        <Chip label={`${surah.verses} verses`} variant="outline" />
        {explored ? <Chip label="✓ Explored" variant="green" /> : null}
      </View>
      <View style={styles.themeWrap}>
        <Text style={styles.theme} numberOfLines={3}>
          {surah.theme}
        </Text>
      </View>
      <View style={styles.ctaBar}>
        <Text style={styles.ctaText}>EXPLORE THIS SURAH →</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: RADII.md,
    borderWidth: 2,
    borderColor: COLORS.border,
    marginBottom: 14,
    overflow: 'hidden',
    ...SHADOWS.sm,
  },
  exploredCard: { borderLeftWidth: 5, borderLeftColor: COLORS.goldMid },
  head: {
    backgroundColor: COLORS.blue,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  numBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.goldMid,
    alignItems: 'center',
    justifyContent: 'center',
  },
  numBadgeText: { color: COLORS.ink, fontWeight: '800', fontSize: 13 },
  enName: { color: COLORS.white, fontSize: 17, fontWeight: '800' },
  arName: { color: COLORS.goldLight, fontSize: 22, textAlign: 'right', writingDirection: 'rtl', marginTop: 2 },
  meaning: { color: 'rgba(255,255,255,0.7)', fontSize: 12, fontStyle: 'italic', marginTop: 2 },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 10,
    paddingTop: 10,
    paddingBottom: 4,
    backgroundColor: COLORS.offwhite,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  themeWrap: { paddingHorizontal: 14, paddingVertical: 10 },
  theme: { color: COLORS.inkMid, fontSize: 13, lineHeight: 19, fontStyle: 'italic' },
  ctaBar: {
    backgroundColor: COLORS.bluePale,
    paddingVertical: 10,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  ctaText: { color: COLORS.blue, fontSize: 12, fontWeight: '800', letterSpacing: 1 },
});
