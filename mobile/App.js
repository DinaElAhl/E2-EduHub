import React, { useEffect, useState, useCallback } from 'react';
import { StatusBar } from 'expo-status-bar';
import { View, Text, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts as useAmiri, Amiri_400Regular, Amiri_700Bold } from '@expo-google-fonts/amiri';
import { useFonts as usePlayfair, PlayfairDisplay_500Medium, PlayfairDisplay_700Bold } from '@expo-google-fonts/playfair-display';
import { useFonts as useDM, DMSans_400Regular, DMSans_500Medium, DMSans_700Bold } from '@expo-google-fonts/dm-sans';

import { PrefsProvider, usePrefs } from './src/state/PrefsContext';
import HomeScreen from './src/screens/HomeScreen';
import SurahScreen from './src/screens/SurahScreen';
import QuizScreen from './src/screens/QuizScreen';
import AboutScreen from './src/screens/AboutScreen';
import OnboardingScreen from './src/screens/OnboardingScreen';
import { COLORS } from './src/theme/colors';

SplashScreen.preventAutoHideAsync().catch(() => {});

const Stack = createNativeStackNavigator();

function Root() {
  const { ready, onboarded } = usePrefs();
  if (!ready) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.offwhite }}>
        <ActivityIndicator color={COLORS.blue} />
      </View>
    );
  }
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: COLORS.offwhite } }}>
        {!onboarded ? (
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        ) : (
          <>
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="Surah" component={SurahScreen} />
            <Stack.Screen name="Quiz" component={QuizScreen} options={{ presentation: 'modal' }} />
            <Stack.Screen name="About" component={AboutScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  const [amiriLoaded] = useAmiri({ Amiri_400Regular, Amiri_700Bold });
  const [playfairLoaded] = usePlayfair({ PlayfairDisplay_500Medium, PlayfairDisplay_700Bold });
  const [dmLoaded] = useDM({ DMSans_400Regular, DMSans_500Medium, DMSans_700Bold });

  const fontsReady = amiriLoaded && playfairLoaded && dmLoaded;

  const onLayout = useCallback(async () => {
    if (fontsReady) {
      try { await SplashScreen.hideAsync(); } catch (_) {}
    }
  }, [fontsReady]);

  if (!fontsReady) return null;

  return (
    <SafeAreaProvider onLayout={onLayout}>
      <StatusBar style="light" backgroundColor={COLORS.blue} />
      <PrefsProvider>
        <Root />
      </PrefsProvider>
    </SafeAreaProvider>
  );
}
