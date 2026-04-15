import { router } from 'expo-router';
import { View } from 'react-native';
import { Button, Text } from 'react-native-paper';

import { EmptyState, HeroBanner, Screen } from '@/components';
import { colors } from '@/theme';
import { useAppState } from '@/store/AppState';

export default function QuizIntroScreen() {
  const { quizResult } = useAppState();

  return (
    <Screen>
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <HeroBanner title="Discover your mindset" subtitle="Answer 12 questions in about 5 minutes to see which career styles fit you best." />
        <EmptyState
          title="Short, focused quiz"
          subtitle="We map your choices into a mindset profile and suggest tracks that make sense for your strengths."
          icon="brain"
        />
        <View style={{ gap: 12, marginTop: 18 }}>
          <Button mode="contained" onPress={() => router.push('/(tabs)/quiz/questions')} style={{ borderRadius: 24, paddingVertical: 6 }}>
            Start Quiz
          </Button>
          {quizResult ? (
            <Button mode="outlined" onPress={() => router.push('/(tabs)/quiz/result')} style={{ borderRadius: 24, paddingVertical: 6 }}>
              View past result
            </Button>
          ) : null}
        </View>
        <Text style={{ color: colors.textSecondary, textAlign: 'center', marginTop: 18 }}>No pressure, no wrong answers. Just a sharper recommendation engine.</Text>
      </View>
    </Screen>
  );
}
