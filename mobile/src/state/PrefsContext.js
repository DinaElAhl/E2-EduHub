// Global preferences + progress, persisted to AsyncStorage.
// Tracks: ageLevel, languageLevel, exploredSurahs (Set), quizScores (per-surah best).

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'qe.prefs.v1';

const DEFAULTS = {
  ageLevel: 'middle',
  languageLevel: 'intermediate',
  exploredSurahs: [],
  quizScores: {}, // { [surahNumber]: { best: number, total: number } }
  onboarded: false,
};

const PrefsContext = createContext(null);

export function PrefsProvider({ children }) {
  const [state, setState] = useState(DEFAULTS);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(KEY);
        if (raw) setState({ ...DEFAULTS, ...JSON.parse(raw) });
      } catch (_) {}
      setReady(true);
    })();
  }, []);

  const persist = useCallback(async (next) => {
    setState(next);
    try { await AsyncStorage.setItem(KEY, JSON.stringify(next)); } catch (_) {}
  }, []);

  const setAgeLevel = (ageLevel) => persist({ ...state, ageLevel });
  const setLanguageLevel = (languageLevel) => persist({ ...state, languageLevel });
  const markExplored = (n) => {
    if (state.exploredSurahs.includes(n)) return;
    persist({ ...state, exploredSurahs: [...state.exploredSurahs, n] });
  };
  const recordQuizScore = (n, score, total) => {
    const prev = state.quizScores[n]?.best ?? 0;
    if (score <= prev) return persist({ ...state, exploredSurahs: state.exploredSurahs.includes(n) ? state.exploredSurahs : [...state.exploredSurahs, n] });
    persist({
      ...state,
      quizScores: { ...state.quizScores, [n]: { best: score, total } },
      exploredSurahs: state.exploredSurahs.includes(n) ? state.exploredSurahs : [...state.exploredSurahs, n],
    });
  };
  const completeOnboarding = () => persist({ ...state, onboarded: true });
  const resetAll = () => persist({ ...DEFAULTS, onboarded: state.onboarded });

  return (
    <PrefsContext.Provider value={{ ...state, ready, setAgeLevel, setLanguageLevel, markExplored, recordQuizScore, completeOnboarding, resetAll }}>
      {children}
    </PrefsContext.Provider>
  );
}

export const usePrefs = () => {
  const ctx = useContext(PrefsContext);
  if (!ctx) throw new Error('usePrefs must be used within PrefsProvider');
  return ctx;
};
