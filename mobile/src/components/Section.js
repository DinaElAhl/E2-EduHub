import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, RADII } from '../theme/colors';

export function SectionHeader({ children }) {
  return (
    <View style={styles.headerWrap}>
      <Text style={styles.header}>{children}</Text>
    </View>
  );
}

export function Box({ children, variant = 'blue', label }) {
  const v = boxColors(variant);
  return (
    <View style={[styles.box, { backgroundColor: v.bg, borderLeftColor: v.border }]}>
      {label ? <Text style={[styles.boxLabel, { color: v.label }]}>{label}</Text> : null}
      <View>{children}</View>
    </View>
  );
}

export function Bullet({ children, highlight }) {
  return (
    <View style={styles.bullet}>
      <View style={[styles.dot, highlight && { backgroundColor: COLORS.green }]} />
      <Text style={styles.bulletText}>{children}</Text>
    </View>
  );
}

export function StatsBar({ stats }) {
  return (
    <View style={styles.stats}>
      {stats.map((s, i) => (
        <View key={i} style={styles.statCell}>
          <Text style={styles.statVal}>{s.value}</Text>
          <Text style={styles.statLbl}>{s.label}</Text>
        </View>
      ))}
    </View>
  );
}

function boxColors(variant) {
  if (variant === 'gold') return { bg: COLORS.goldPale, border: COLORS.goldMid, label: COLORS.goldDark };
  if (variant === 'green') return { bg: COLORS.greenPale, border: COLORS.green, label: COLORS.green };
  return { bg: COLORS.bluePale, border: COLORS.blueLight, label: COLORS.blue };
}

const styles = StyleSheet.create({
  headerWrap: { borderBottomWidth: 2, borderBottomColor: COLORS.borderGold, marginTop: 18, marginBottom: 10, paddingBottom: 5 },
  header: { fontSize: 14, fontWeight: '800', color: COLORS.blue, letterSpacing: 0.3 },
  box: {
    borderLeftWidth: 4,
    borderRadius: RADII.sm,
    padding: 12,
    marginBottom: 10,
  },
  boxLabel: { fontSize: 10, fontWeight: '800', letterSpacing: 1, marginBottom: 6 },
  bullet: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: COLORS.white,
    borderRadius: RADII.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 10,
    marginBottom: 7,
  },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: COLORS.goldMid, marginTop: 7, marginRight: 10 },
  bulletText: { color: COLORS.inkSoft, fontSize: 14, lineHeight: 21, flex: 1 },
  stats: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: COLORS.blue,
    borderRadius: RADII.md,
    padding: 14,
    marginBottom: 14,
  },
  statCell: { minWidth: '50%', alignItems: 'center', paddingVertical: 6 },
  statVal: { color: COLORS.goldLight, fontWeight: '800', fontSize: 18 },
  statLbl: { color: 'rgba(255,255,255,0.6)', fontSize: 10, letterSpacing: 1.2, marginTop: 1, textTransform: 'uppercase' },
});
