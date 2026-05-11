import React, { useEffect, useState, useMemo } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getSurahByNumber } from '../data/surahs';
import { getContent } from '../data/content';
import { COLORS, RADII } from '../theme/colors';
import { LEVEL_DEPTH } from '../theme/levels';
import { usePrefs } from '../state/PrefsContext';
import { Chip } from '../components/Chip';
import { VerseBlock, InlineArabic } from '../components/VerseBlock';
import { Box, Bullet, SectionHeader, StatsBar } from '../components/Section';

const TABS = [
  { id: 'overview',    label: 'Overview' },
  { id: 'fulltext',    label: 'Full Text' },
  { id: 'vocab',       label: 'Vocabulary' },
  { id: 'dyk',         label: 'Did You Know' },
  { id: 'lifeapp',     label: 'Life Application' },
  { id: 'reflection',  label: 'Reflection' },
  { id: 'connections', label: 'Connections' },
  { id: 'quiz',        label: 'Quiz' },
];

export default function SurahScreen({ route, navigation }) {
  const { surahNumber } = route.params;
  const surah = getSurahByNumber(surahNumber);
  const content = getContent(surahNumber);
  const { ageLevel, markExplored } = usePrefs();
  const depth = LEVEL_DEPTH[ageLevel] || LEVEL_DEPTH.middle;
  const [tab, setTab] = useState('overview');

  useEffect(() => {
    markExplored(surahNumber);
  }, [surahNumber]);

  if (!surah) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.notFound}>Surah not found.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.back}>
          <Text style={styles.backText}>‹ Back</Text>
        </Pressable>
        <View style={{ flex: 1 }}>
          <Text style={styles.headerEn}>{surah.n}. {surah.en}</Text>
          <Text style={styles.headerAr}>{surah.ar}</Text>
        </View>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabBar} contentContainerStyle={{ paddingHorizontal: 10 }}>
        {TABS.map((t) => (
          <Pressable key={t.id} onPress={() => setTab(t.id)} style={[styles.tab, tab === t.id && styles.tabActive]}>
            <Text style={[styles.tabLabel, tab === t.id && styles.tabLabelActive]}>{t.label}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <ScrollView style={styles.body} contentContainerStyle={{ padding: 16 }}>
        <TabContent tab={tab} surah={surah} content={content} depth={depth} onStartQuiz={() => navigation.navigate('Quiz', { surahNumber })} />
      </ScrollView>
    </SafeAreaView>
  );
}

function TabContent({ tab, surah, content, depth, onStartQuiz }) {
  if (!content) return <ComingSoon surah={surah} />;
  if (tab === 'overview') return <OverviewTab surah={surah} content={content} depth={depth} />;
  if (tab === 'fulltext') return <FullTextTab content={content} />;
  if (tab === 'vocab') return <VocabTab content={content} depth={depth} />;
  if (tab === 'dyk') return <DykTab content={content} depth={depth} />;
  if (tab === 'lifeapp') return <LifeAppTab content={content} />;
  if (tab === 'reflection') return <ReflectionTab content={content} depth={depth} />;
  if (tab === 'connections') return <ConnectionsTab content={content} depth={depth} />;
  if (tab === 'quiz') return <QuizPreview onStart={onStartQuiz} />;
  return null;
}

function ComingSoon({ surah }) {
  return (
    <View>
      <StatsBar stats={[
        { label: 'Surah No.', value: String(surah.n) },
        { label: 'Verses', value: String(surah.verses) },
        { label: 'Type', value: surah.type },
        { label: 'Juz', value: surah.juz },
      ]} />
      <Box variant="blue" label="THEME">
        <Text style={{ color: COLORS.inkSoft, fontSize: 14, lineHeight: 21 }}>{surah.theme}</Text>
      </Box>
      <Text style={styles.comingSoon}>Full lesson content for this Surah is being prepared. The complete experience is available for Juz Amma Surahs (78, 103, 112, 113, 114) in this trial.</Text>
    </View>
  );
}

function OverviewTab({ surah, content, depth }) {
  const { ageLevel } = usePrefs();
  const themes = content.themes?.[ageLevel] || content.themes?.middle || [];
  const features = content.features?.[ageLevel] || content.features?.middle || [];
  return (
    <View>
      <StatsBar stats={content.stats || []} />

      {content.nameReveal ? (
        <Box variant="gold">
          <Text style={styles.nameRevealEn}>{content.nameReveal.icon}  {content.nameReveal.en}</Text>
          <Text style={styles.nameRevealAr}>{content.nameReveal.ar}</Text>
          {content.nameReveal.detail ? <Text style={styles.nameRevealDetail}>{content.nameReveal.detail}</Text> : null}
        </Box>
      ) : null}

      {ageLevel === 'elementary' && content.centralIdea ? (
        <Box variant="blue" label="MAIN IDEA">
          <Text style={styles.boxText}>{content.centralIdea}</Text>
        </Box>
      ) : null}

      <SectionHeader>Main Themes</SectionHeader>
      {themes.slice(0, depth.maxBulletsPerSection).map((t, i) => (
        <Bullet key={i}>{t}</Bullet>
      ))}

      {content.keyVerse ? (
        <>
          <SectionHeader>Key Verse</SectionHeader>
          <InlineArabic
            ar={content.keyVerse.ar}
            latin={content.keyVerse.latin}
            en={content.keyVerse.en}
            source={content.keyVerse.ref}
          />
        </>
      ) : null}

      {features.length ? (
        <>
          <SectionHeader>Notable Features</SectionHeader>
          {features.slice(0, depth.maxBulletsPerSection).map((t, i) => (
            <Bullet key={i}>{t}</Bullet>
          ))}
        </>
      ) : null}
    </View>
  );
}

function FullTextTab({ content }) {
  return (
    <View>
      <SectionHeader>Verses</SectionHeader>
      {(content.verses || []).map((v, i) => (
        <VerseBlock key={i} verse={v} />
      ))}
    </View>
  );
}

function VocabTab({ content, depth }) {
  if (!content.vocab?.length) return <Text style={styles.empty}>Vocabulary coming soon.</Text>;
  return (
    <View>
      <SectionHeader>Vocabulary</SectionHeader>
      {content.vocab.map((v, i) => (
        <View key={i} style={styles.vocabCard}>
          <View style={styles.vocabHead}>
            <Text style={styles.vocabAr}>{v.ar}</Text>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.vocabEn}>{v.en}</Text>
              <Text style={styles.vocabLatin}>{v.latin}</Text>
            </View>
          </View>
          {depth.showVocabRoots && v.root ? (
            <View style={styles.rootBadge}>
              <Text style={styles.rootAr}>{v.root}</Text>
              <Text style={styles.rootRoman}>{v.rootRoman}</Text>
            </View>
          ) : null}
          {(v.meanings || []).slice(0, depth.maxBulletsPerSection).map((m, j) => (
            <Text key={j} style={styles.vocabLine}>→  {m}</Text>
          ))}
        </View>
      ))}
    </View>
  );
}

function DykTab({ content, depth }) {
  if (!content.didYouKnow?.length) return <Text style={styles.empty}>Did You Know facts coming soon.</Text>;
  return (
    <View>
      <SectionHeader>Did You Know?</SectionHeader>
      {content.didYouKnow.map((d, i) => (
        <Box key={i} variant="gold" label={d.label?.toUpperCase()}>
          <InlineArabic ar={d.ar} latin={d.latin} en={d.en} source={d.source} variant="gold" />
          {d.note ? <Text style={styles.note}>{d.note}</Text> : null}
        </Box>
      ))}
    </View>
  );
}

function LifeAppTab({ content }) {
  return (
    <View>
      <SectionHeader>Living This Surah</SectionHeader>
      {(content.lifeApp || []).map((l, i) => (
        <Box key={i} variant="blue" label={l.label?.toUpperCase()}>
          {l.ar || l.en ? (
            <InlineArabic ar={l.ar} latin={l.latin} en={l.en} source={l.source} />
          ) : null}
          {(l.points || []).map((p, j) => (
            <Text key={j} style={styles.point}>• {p}</Text>
          ))}
        </Box>
      ))}

      {content.actions?.length ? (
        <>
          <SectionHeader>Action Steps</SectionHeader>
          {content.actions.map((a, i) => (
            <View key={i} style={styles.actionStep}>
              <Text style={styles.actionTag}>⚡  {a.tag}</Text>
              <Text style={styles.actionTitle}>{a.title}</Text>
              {(a.steps || []).map((s, j) => (
                <View key={j} style={styles.actionLine}>
                  <View style={styles.actionNum}><Text style={styles.actionNumText}>{j + 1}</Text></View>
                  <Text style={styles.actionText}>{s}</Text>
                </View>
              ))}
            </View>
          ))}
        </>
      ) : null}
    </View>
  );
}

function ReflectionTab({ content, depth }) {
  const items = content.reflection || [];
  const shown = depth.showAdvancedReflection ? items : items.slice(0, 2);
  return (
    <View>
      <SectionHeader>Reflection Questions</SectionHeader>
      {shown.map((r, i) => (
        <Box key={i} variant="gold" label={r.label?.toUpperCase()}>
          {r.ar || r.en ? (
            <InlineArabic ar={r.ar} latin={r.latin} en={r.en} source={r.source} variant="gold" />
          ) : null}
          <Text style={styles.prompt}>{r.prompt}</Text>
        </Box>
      ))}
    </View>
  );
}

function ConnectionsTab({ content, depth }) {
  if (!content.connections) return <Text style={styles.empty}>Connections coming soon.</Text>;
  const { munasabah = [], themes = [] } = content.connections;
  return (
    <View>
      {depth.showMunasabah && munasabah.length ? (
        <>
          <SectionHeader>Neighboring Surahs (Munasabah)</SectionHeader>
          {munasabah.map((m, i) => (
            <Box key={i} variant="blue" label={m.with?.toUpperCase()}>
              {m.ar || m.en ? <InlineArabic ar={m.ar} en={m.en} source={m.ref} /> : null}
              {m.note ? <Text style={styles.note}>{m.note}</Text> : null}
            </Box>
          ))}
        </>
      ) : null}
      <SectionHeader>Thematic Connections</SectionHeader>
      <View style={styles.themeRow}>
        {themes.map((t, i) => <Chip key={i} label={t} variant="outline" />)}
      </View>
    </View>
  );
}

function QuizPreview({ onStart }) {
  return (
    <View style={styles.quizPreview}>
      <Text style={styles.quizPreviewTitle}>Ready to test what you learned?</Text>
      <Text style={styles.quizPreviewSub}>Questions adapt to your selected age level.</Text>
      <Pressable onPress={onStart} style={styles.quizStartBtn}>
        <Text style={styles.quizStartText}>START QUIZ →</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.offwhite },
  header: { backgroundColor: COLORS.blue, paddingHorizontal: 14, paddingVertical: 12, flexDirection: 'row', alignItems: 'center' },
  back: { marginRight: 14 },
  backText: { color: COLORS.white, fontSize: 16, fontWeight: '700' },
  headerEn: { color: COLORS.white, fontSize: 18, fontWeight: '800' },
  headerAr: { color: COLORS.goldLight, fontSize: 16, textAlign: 'right', writingDirection: 'rtl' },
  tabBar: { backgroundColor: COLORS.white, borderBottomWidth: 1, borderBottomColor: COLORS.border, maxHeight: 44 },
  tab: { paddingHorizontal: 14, paddingVertical: 12, borderBottomWidth: 3, borderBottomColor: 'transparent' },
  tabActive: { borderBottomColor: COLORS.goldMid },
  tabLabel: { color: COLORS.inkLight, fontSize: 12, fontWeight: '700' },
  tabLabelActive: { color: COLORS.blue, fontWeight: '800' },
  body: { flex: 1 },
  notFound: { padding: 30, textAlign: 'center', color: COLORS.inkLight },
  nameRevealEn: { fontSize: 14, fontWeight: '800', color: COLORS.goldDark, marginBottom: 4 },
  nameRevealAr: { fontSize: 22, color: COLORS.blue, textAlign: 'right', writingDirection: 'rtl', marginBottom: 6 },
  nameRevealDetail: { fontSize: 13, color: COLORS.inkSoft, lineHeight: 19 },
  boxText: { color: COLORS.inkSoft, fontSize: 14, lineHeight: 21 },
  comingSoon: { padding: 20, color: COLORS.inkLight, textAlign: 'center', lineHeight: 20 },
  empty: { color: COLORS.inkLight, textAlign: 'center', padding: 20 },
  vocabCard: {
    backgroundColor: COLORS.white,
    borderRadius: RADII.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 10,
    overflow: 'hidden',
  },
  vocabHead: {
    backgroundColor: COLORS.bluePale,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  vocabAr: { fontSize: 30, color: COLORS.blue, writingDirection: 'rtl', textAlign: 'right' },
  vocabEn: { fontSize: 14, fontWeight: '800', color: COLORS.ink },
  vocabLatin: { fontSize: 12, color: COLORS.goldDark, fontStyle: 'italic', marginTop: 2 },
  rootBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.bluePale,
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    margin: 12,
    borderRadius: 6,
  },
  rootAr: { color: COLORS.blue, fontSize: 14, writingDirection: 'rtl' },
  rootRoman: { color: COLORS.blueMid, fontWeight: '800', fontSize: 11, marginLeft: 8 },
  vocabLine: { paddingHorizontal: 14, paddingVertical: 4, color: COLORS.inkSoft, fontSize: 13, lineHeight: 19 },
  note: { fontSize: 12, color: COLORS.inkSoft, lineHeight: 18, marginTop: 6, fontStyle: 'italic' },
  point: { fontSize: 13, color: COLORS.inkSoft, lineHeight: 19, marginVertical: 2 },
  actionStep: {
    backgroundColor: COLORS.greenPale,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.green,
    borderRadius: RADII.sm,
    padding: 12,
    marginBottom: 10,
  },
  actionTag: { fontSize: 10, fontWeight: '800', letterSpacing: 1, color: COLORS.green },
  actionTitle: { fontSize: 14, fontWeight: '800', color: COLORS.ink, marginVertical: 6 },
  actionLine: { flexDirection: 'row', alignItems: 'flex-start', backgroundColor: COLORS.white, borderRadius: 8, padding: 8, marginBottom: 5 },
  actionNum: { width: 22, height: 22, borderRadius: 11, backgroundColor: COLORS.green, alignItems: 'center', justifyContent: 'center', marginRight: 8 },
  actionNumText: { color: COLORS.white, fontSize: 11, fontWeight: '800' },
  actionText: { color: COLORS.inkSoft, fontSize: 13, lineHeight: 19, flex: 1 },
  prompt: { color: COLORS.inkSoft, fontSize: 14, lineHeight: 22, marginTop: 6 },
  themeRow: { flexDirection: 'row', flexWrap: 'wrap', marginVertical: 8 },
  quizPreview: { alignItems: 'center', paddingVertical: 40 },
  quizPreviewTitle: { fontSize: 18, fontWeight: '800', color: COLORS.blue, marginBottom: 6 },
  quizPreviewSub: { color: COLORS.inkMid, marginBottom: 20 },
  quizStartBtn: { backgroundColor: COLORS.goldMid, paddingHorizontal: 28, paddingVertical: 12, borderRadius: RADII.sm },
  quizStartText: { color: COLORS.ink, fontSize: 14, fontWeight: '800', letterSpacing: 1 },
});
