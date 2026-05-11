import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, RADII } from '../theme/colors';
import { LANG_DISPLAY } from '../theme/levels';
import { usePrefs } from '../state/PrefsContext';

export function VerseBlock({ verse }) {
  const { languageLevel } = usePrefs();
  const display = LANG_DISPLAY[languageLevel] || LANG_DISPLAY.intermediate;

  return (
    <View style={styles.wrap}>
      {verse.n != null && (
        <View style={styles.numBar}>
          <Text style={styles.numText}>VERSE {verse.n}  ·  آية {verse.n}</Text>
        </View>
      )}
      {display.showArabic && (
        <View style={styles.arWrap}>
          <Text style={[styles.ar, { fontSize: display.arabicSize }]}>{verse.ar}</Text>
        </View>
      )}
      {display.showTransliteration && verse.latin ? (
        <Text style={styles.latin}>{verse.latin}</Text>
      ) : null}
      {display.showTranslation && verse.en ? (
        <Text style={styles.en}>{verse.en}</Text>
      ) : null}
    </View>
  );
}

export function InlineArabic({ ar, latin, en, source, variant = 'blue' }) {
  const { languageLevel } = usePrefs();
  const display = LANG_DISPLAY[languageLevel] || LANG_DISPLAY.intermediate;
  const isGold = variant === 'gold';
  return (
    <View style={[styles.inline, isGold ? styles.inlineGold : styles.inlineBlue]}>
      {display.showArabic && ar ? (
        <Text style={[styles.inlineAr, isGold && { color: COLORS.goldDark }]}>{ar}</Text>
      ) : null}
      {display.showTransliteration && latin ? (
        <Text style={styles.inlineLatin}>{latin}</Text>
      ) : null}
      {display.showTranslation && en ? (
        <Text style={styles.inlineEn}>{en}</Text>
      ) : null}
      {source ? <Text style={styles.inlineSource}>— {source}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: COLORS.white,
    borderRadius: RADII.sm,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    overflow: 'hidden',
    marginBottom: 10,
  },
  numBar: { backgroundColor: COLORS.blue, paddingVertical: 4, paddingHorizontal: 12 },
  numText: { color: 'rgba(255,255,255,0.85)', fontSize: 10, fontWeight: '700', letterSpacing: 1 },
  arWrap: { backgroundColor: COLORS.bluePale, paddingHorizontal: 14, paddingVertical: 10 },
  ar: {
    color: COLORS.blue,
    textAlign: 'right',
    writingDirection: 'rtl',
    lineHeight: 38,
  },
  latin: { paddingHorizontal: 14, paddingTop: 8, color: COLORS.inkMid, fontStyle: 'italic', fontSize: 13, lineHeight: 19 },
  en: { paddingHorizontal: 14, paddingVertical: 10, color: COLORS.inkSoft, fontSize: 14, lineHeight: 20 },
  inline: {
    borderRadius: RADII.sm,
    padding: 10,
    marginVertical: 6,
    borderWidth: 1,
  },
  inlineBlue: { backgroundColor: COLORS.bluePale, borderColor: COLORS.border, borderRightWidth: 4, borderRightColor: COLORS.blueLight },
  inlineGold: { backgroundColor: COLORS.goldPale, borderColor: COLORS.borderGold, borderRightWidth: 4, borderRightColor: COLORS.goldMid },
  inlineAr: { fontSize: 18, color: COLORS.blue, textAlign: 'right', writingDirection: 'rtl', lineHeight: 34, marginBottom: 4 },
  inlineLatin: { fontSize: 12, color: COLORS.inkMid, fontStyle: 'italic', marginBottom: 3 },
  inlineEn: { fontSize: 13, color: COLORS.inkSoft, lineHeight: 19 },
  inlineSource: { fontSize: 10, color: COLORS.goldDark, fontWeight: '700', marginTop: 4 },
});
