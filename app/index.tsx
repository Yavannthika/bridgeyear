import { Redirect } from 'expo-router';

import { LoadingOverlay } from '@/components';
import { useAppState } from '@/store/AppState';

export default function IndexScreen() {
  const { hydrated, isLoggedIn, profile } = useAppState();

  if (!hydrated) {
    return <LoadingOverlay visible />;
  }

  if (!isLoggedIn || !profile) {
    return <Redirect href="/auth/splash" />;
  }

  if (!profile.onboardingComplete) {
    return <Redirect href="/auth/onboarding" />;
  }

  return <Redirect href="/(tabs)/tracks" />;
}
