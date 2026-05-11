import React, { useMemo, useState } from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getSurahByNumber } from '../data/surahs';
import { getContent } from '../data/content';
import { COLORS, RADII } from '../theme/colors';
import { LEVEL_DEPTH } from '../theme/levels';
import { usePrefs } from '../state/PrefsContext';

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

export default function QuizScreen({ route, navigation }) {
  const { surahNumber } = route.params;
  const surah = getSurahByNumber(surahNumber);
  const content = getContent(surahNumber);
  const { ageLevel, recordQuizScore } = usePrefs();
  const depth = LEVEL_DEPTH[ageLevel] || LEVEL_DEPTH.middle;

  const questions = useMemo(() => {
    if (!content?.quiz) return [];
    return shuffle(content.quiz).slice(0, depth.quizQuestionCount).map((q) => ({
      ...q,
      shuffledOpts: shuffle(q.opts),
    }));
  }, [content, depth.quizQuestionCount]);

  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [done, setDone] = useState(false);

  if (!surah || !content || !questions.length) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.empty}>No quiz available for this Surah yet.</Text>
        <Pressable onPress={() => navigation.goBack()} style={styles.btn}><Text style={styles.btnText}>← Back</Text></Pressable>
      </SafeAreaView>
    );
  }

  const q = questions[idx];

  const onPick = (opt) => {
    if (answered) return;
    setPicked(opt);
    setAnswered(true);
    if (opt === q.a) setScore((s) => s + 1);
  };

  const onNext = () => {
    if (idx + 1 >= questions.length) {
      recordQuizScore(surahNumber, score + (picked === q.a ? 0 : 0), questions.length);
      setDone(true);
      return;
    }
    setIdx((i) => i + 1);
    setPicked(null);
    setAnswered(false);
  };

  const onRetry = () => {
    setIdx(0); setScore(0); setPicked(null); setAnswered(false); setDone(false);
  };

  if (done) {
    const finalScore = score;
    const msg = finalScore === questions.length
      ? 'Perfect! May Allah increase you in knowledge.'
      : finalScore >= questions.length - 1
      ? 'Excellent — one away from perfect!'
      : finalScore >= 1
      ? 'Good start! Review the lesson and try again.'
      : 'A great reason to explore this Surah deeply. Open the lesson tabs!';
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.center}>
          <Text style={styles.scoreNum}>{finalScore}/{questions.length}</Text>
          <Text style={styles.scoreMsg}>{msg}</Text>
          <View style={styles.btnRow}>
            <Pressable onPress={onRetry} style={styles.btn}><Text style={styles.btnText}>Try Again ↺</Text></Pressable>
            <Pressable onPress={() => navigation.goBack()} style={[styles.btn, styles.btnSecondary]}><Text style={styles.btnText}>Back to Surah</Text></Pressable>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()}><Text style={styles.back}>✕</Text></Pressable>
        <View style={{ flex: 1, alignItems: 'center' }}>
          <Text style={styles.surahTag}>SURAH {surah.n}  ·  {surah.en.toUpperCase()}</Text>
          <Text style={styles.progress}>Question {idx + 1} of {questions.length}</Text>
        </View>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.arName}>{surah.ar}</Text>
        <Text style={styles.question}>{q.q}</Text>

        <View style={styles.opts}>
          {q.shuffledOpts.map((opt) => {
            const isCorrect = answered && opt === q.a;
            const isWrong = answered && opt === picked && opt !== q.a;
            return (
              <Pressable
                key={opt}
                onPress={() => onPick(opt)}
                style={[styles.opt, isCorrect && styles.optCorrect, isWrong && styles.optWrong]}>
                <Text style={[styles.optText, (isCorrect || isWrong) && { fontWeight: '800' }]}>{opt}</Text>
              </Pressable>
            );
          })}
        </View>

        {answered ? (
          <View style={styles.feedback}>
            <Text style={styles.feedbackText}>
              {picked === q.a ? '✓ Correct! MashaAllah!' : `Correct: ${q.a}`}
            </Text>
            <Pressable onPress={onNext} style={styles.btn}>
              <Text style={styles.btnText}>{idx + 1 >= questions.length ? 'See Score →' : 'Next →'}</Text>
            </Pressable>
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.offwhite },
  header: { flexDirection: 'row', alignItems: 'center', padding: 12, backgroundColor: COLORS.blue },
  back: { color: COLORS.white, fontSize: 20, fontWeight: '800', width: 24 },
  surahTag: { color: COLORS.goldLight, fontSize: 11, fontWeight: '800', letterSpacing: 1.2 },
  progress: { color: 'rgba(255,255,255,0.85)', fontSize: 12, marginTop: 2 },
  body: { padding: 22 },
  arName: { fontSize: 38, color: COLORS.blue, textAlign: 'center', marginVertical: 12, writingDirection: 'rtl' },
  question: { fontSize: 16, fontWeight: '800', color: COLORS.ink, textAlign: 'center', lineHeight: 23, marginBottom: 18 },
  opts: { gap: 10 },
  opt: { backgroundColor: COLORS.white, borderWidth: 2, borderColor: COLORS.border, borderRadius: RADII.sm, padding: 14 },
  optCorrect: { backgroundColor: COLORS.bluePale, borderColor: COLORS.blue },
  optWrong: { backgroundColor: COLORS.redPale, borderColor: COLORS.red },
  optText: { color: COLORS.inkSoft, fontSize: 14, textAlign: 'center' },
  feedback: { alignItems: 'center', marginTop: 20 },
  feedbackText: { color: COLORS.inkSoft, fontSize: 14, marginBottom: 14, textAlign: 'center' },
  btnRow: { flexDirection: 'row', gap: 10, marginTop: 14 },
  btn: { backgroundColor: COLORS.blue, paddingHorizontal: 24, paddingVertical: 12, borderRadius: RADII.sm },
  btnSecondary: { backgroundColor: COLORS.goldMid },
  btnText: { color: COLORS.white, fontWeight: '800', letterSpacing: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 30 },
  scoreNum: { fontSize: 52, fontWeight: '800', color: COLORS.blue },
  scoreMsg: { fontSize: 14, color: COLORS.inkMid, textAlign: 'center', marginTop: 8, lineHeight: 21 },
  empty: { color: COLORS.inkLight, textAlign: 'center', padding: 30 },
});
