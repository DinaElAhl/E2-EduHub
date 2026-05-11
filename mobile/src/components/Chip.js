import React from 'react';
import { Pressable, Text, View, StyleSheet } from 'react-native';
import { COLORS } from '../theme/colors';

export function Chip({ label, active, onPress, variant = 'default', icon }) {
  const colors = variantColors(variant, active);
  const Container = onPress ? Pressable : View;
  return (
    <Container
      onPress={onPress}
      style={[styles.chip, { backgroundColor: colors.bg, borderColor: colors.border }]}>
      {icon ? <Text style={styles.icon}>{icon}</Text> : null}
      <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
    </Container>
  );
}

function variantColors(variant, active) {
  if (variant === 'gold') {
    return active
      ? { bg: COLORS.gold, border: COLORS.gold, text: COLORS.ink }
      : { bg: COLORS.goldPale, border: COLORS.borderGold, text: COLORS.goldDark };
  }
  if (variant === 'green') {
    return { bg: COLORS.greenPale, border: COLORS.green, text: COLORS.green };
  }
  if (variant === 'outline') {
    return { bg: 'transparent', border: COLORS.border, text: COLORS.inkMid };
  }
  return active
    ? { bg: COLORS.blue, border: COLORS.blue, text: COLORS.white }
    : { bg: COLORS.white, border: COLORS.border, text: COLORS.inkMid };
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 6,
    marginBottom: 6,
  },
  icon: { fontSize: 12, marginRight: 4 },
  label: { fontSize: 12, fontWeight: '700' },
});
