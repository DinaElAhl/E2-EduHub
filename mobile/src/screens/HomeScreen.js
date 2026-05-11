import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView, StyleSheet, TextInput, Pressable, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SURAHS, totalMeccan, totalMedinan } from '../data/surahs';
import { hasFullContent } from '../data/content';
import { COLORS, RADII } from '../theme/colors';
import { usePrefs } from '../state/PrefsContext';
import { SurahCard } from '../components/SurahCard';
import { LevelPicker } from '../components/LevelPicker';
import { Chip } from '../components/Chip';
import { BRANDING } from '../config/branding';

const TYPE_FILTERS = [
  { id: 'all',     label: 'All 114' },
  { id: 'full',    label: '★ Full Lessons' },
  { id: 'Meccan',  label: '🕌 Meccan' },
  { id: 'Medinan', label: '🕍 Medinan' },
  { id: 'explored', label: '✓ Explored' },
];

export default function HomeScreen({ navigation }) {
  const { exploredSurahs } = usePrefs();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');

  const list = useMemo(() => {
    return SURAHS.filter((s) => {
      if (filter === 'Meccan' && s.type !== 'Meccan') return false;
      if (filter === 'Medinan' && s.type !== 'Medinan') return false;
      if (filter === 'explored' && !exploredSurahs.includes(s.n)) return false;
      if (filter === 'full' && !hasFullContent(s.n)) return false;
      if (query) {
        const hay = `${s.n} ${s.en} ${s.ar} ${s.meaning} ${s.theme}`.toLowerCase();
        if (!hay.includes(query.toLowerCase())) return false;
      }
      return true;
    });
  }, [query, filter, exploredSurahs]);

  const progress = exploredSurahs.length;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <FlatList
        data={list}
        keyExtractor={(s) => String(s.n)}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View>
            <View style={styles.hero}>
              <Text style={styles.basmala}>بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ</Text>
              <Text style={styles.title}>{BRANDING.appName}</Text>
              <Text style={styles.arabicTitle}>{BRANDING.arabicName}</Text>
              <Text style={styles.tagline}>{BRANDING.tagline}</Text>

              <View style={styles.statsBar}>
                <Stat n="114" l="Surahs" />
                <Stat n="6,236" l="Verses" />
                <Stat n={String(progress)} l="Explored" />
                <Stat n="30" l="Juz" />
                <Stat n={String(totalMeccan)} l="Meccan" />
                <Stat n={String(totalMedinan)} l="Medinan" />
              </View>
            </View>

            <LevelPicker compact />

            <View style={styles.searchRow}>
              <TextInput
                value={query}
                onChangeText={setQuery}
                placeholder="Search Surah, theme, meaning..."
                placeholderTextColor={COLORS.inkLight}
                style={styles.search}
              />
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filterRow}>
              {TYPE_FILTERS.map((f) => (
                <Chip
                  key={f.id}
                  label={f.label}
                  active={filter === f.id}
                  onPress={() => setFilter(f.id)}
                  variant={f.id === 'explored' ? 'gold' : 'default'}
                />
              ))}
            </ScrollView>

            {list.length === 0 ? (
              <Text style={styles.empty}>No Surahs match — try clearing filters.</Text>
            ) : null}
          </View>
        }
        renderItem={({ item }) => (
          <SurahCard
            surah={item}
            explored={exploredSurahs.includes(item.n)}
            onPress={() => navigation.navigate('Surah', { surahNumber: item.n })}
          />
        )}
        ListFooterComponent={
          <Pressable
            onPress={() => navigation.navigate('About')}
            style={styles.aboutLink}>
            <Text style={styles.aboutLinkText}>About · Concepts · Pathways →</Text>
          </Pressable>
        }
      />
    </SafeAreaView>
  );
}

function Stat({ n, l }) {
  return (
    <View style={styles.statCell}>
      <Text style={styles.statN}>{n}</Text>
      <Text style={styles.statL}>{l}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.offwhite },
  listContent: { paddingHorizontal: 14, paddingBottom: 24 },
  hero: {
    backgroundColor: COLORS.white,
    borderRadius: RADII.md,
    padding: 16,
    marginTop: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  basmala: {
    fontSize: 18,
    color: COLORS.blue,
    textAlign: 'center',
    writingDirection: 'rtl',
    marginBottom: 8,
  },
  title: { fontSize: 22, fontWeight: '800', color: COLORS.blue, textAlign: 'center' },
  arabicTitle: { fontSize: 16, color: COLORS.goldDark, textAlign: 'center', writingDirection: 'rtl', marginTop: 2 },
  tagline: { fontSize: 11, color: COLORS.inkLight, textAlign: 'center', letterSpacing: 1, marginTop: 4 },
  statsBar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 14,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 12,
  },
  statCell: { width: '33.33%', alignItems: 'center', paddingVertical: 6 },
  statN: { fontSize: 16, fontWeight: '800', color: COLORS.blue },
  statL: { fontSize: 9, color: COLORS.inkLight, letterSpacing: 1, marginTop: 1, textTransform: 'uppercase' },
  searchRow: { marginBottom: 8 },
  search: {
    backgroundColor: COLORS.white,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: COLORS.border,
    paddingHorizontal: 16,
    paddingVertical: 10,
    color: COLORS.ink,
    fontSize: 14,
  },
  filterRow: { paddingRight: 8, paddingBottom: 8 },
  empty: { color: COLORS.inkLight, fontStyle: 'italic', textAlign: 'center', paddingVertical: 30 },
  aboutLink: {
    paddingVertical: 14,
    alignItems: 'center',
  },
  aboutLinkText: { color: COLORS.blue, fontSize: 12, fontWeight: '700', letterSpacing: 1 },
});
