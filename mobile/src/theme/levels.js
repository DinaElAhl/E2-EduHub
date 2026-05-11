// Age levels and language levels. Drives content adaptation across the app.

export const AGE_LEVELS = [
  { id: 'elementary', label: 'Elementary', range: 'Ages 6–11', emoji: '🌱', shortLabel: 'Elem' },
  { id: 'middle',     label: 'Middle School', range: 'Ages 12–14', emoji: '🌿', shortLabel: 'Mid' },
  { id: 'high',       label: 'High School', range: 'Ages 15–18', emoji: '🌳', shortLabel: 'High' },
  { id: 'adult',      label: 'Adult', range: 'Ages 18+', emoji: '🕌', shortLabel: 'Adult' },
];

export const LANGUAGE_LEVELS = [
  { id: 'beginner',     label: 'Beginner',     desc: 'New to Arabic — maximum English support' },
  { id: 'intermediate', label: 'Intermediate', desc: 'Some Arabic — balance of English and Arabic' },
  { id: 'advanced',     label: 'Advanced',     desc: 'Fluent / native — Arabic-first with light glosses' },
];

// Per-level content depth controls — used by Surah screen tabs to filter what shows.
export const LEVEL_DEPTH = {
  elementary: {
    maxBulletsPerSection: 3,
    showVocabRoots: false,
    showHadithChain: false,
    showMunasabah: false,
    showAdvancedReflection: false,
    quizQuestionCount: 3,
    summaryStyle: 'simple',
  },
  middle: {
    maxBulletsPerSection: 4,
    showVocabRoots: true,
    showHadithChain: false,
    showMunasabah: true,
    showAdvancedReflection: false,
    quizQuestionCount: 4,
    summaryStyle: 'standard',
  },
  high: {
    maxBulletsPerSection: 5,
    showVocabRoots: true,
    showHadithChain: true,
    showMunasabah: true,
    showAdvancedReflection: true,
    quizQuestionCount: 5,
    summaryStyle: 'rich',
  },
  adult: {
    maxBulletsPerSection: 99,
    showVocabRoots: true,
    showHadithChain: true,
    showMunasabah: true,
    showAdvancedReflection: true,
    quizQuestionCount: 6,
    summaryStyle: 'full',
  },
};

export const LANG_DISPLAY = {
  beginner:     { showArabic: true, showTransliteration: true, showTranslation: true, arabicSize: 22 },
  intermediate: { showArabic: true, showTransliteration: true, showTranslation: true, arabicSize: 26 },
  advanced:     { showArabic: true, showTransliteration: false, showTranslation: true, arabicSize: 30 },
};
