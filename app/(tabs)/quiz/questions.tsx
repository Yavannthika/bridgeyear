import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { Button, Text } from 'react-native-paper';

import { AppHeader, ProgressBar, QuizOptionCard, Screen } from '@/components';
import { getQuizProfile, quizQuestions } from '@/data';
import { colors } from '@/theme';
import { QuizProfileId, QuizScoreMap } from '@/types';
import { useAppState } from '@/store/AppState';

function emptyScores(): QuizScoreMap {
  return {
    'logical-thinker': 0,
    'creative-explorer': 0,
    'people-person': 0,
    organiser: 0,
  };
}

function addScores(base: QuizScoreMap, next: QuizScoreMap) {
  return {
    'logical-thinker': base['logical-thinker'] + next['logical-thinker'],
    'creative-explorer': base['creative-explorer'] + next['creative-explorer'],
    'people-person': base['people-person'] + next['people-person'],
    organiser: base.organiser + next.organiser,
  };
}

function determineProfile(scores: QuizScoreMap): QuizProfileId {
  return Object.entries(scores).sort((left, right) => right[1] - left[1])[0][0] as QuizProfileId;
}

export default function QuizQuestionsScreen() {
  const { setQuizResult } = useAppState();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const question = quizQuestions[currentIndex];
  const selectedOptionId = answers[question.id];
  const selectedOption = useMemo(() => question.options.find((option) => option.id === selectedOptionId), [question, selectedOptionId]);
  const progress = (currentIndex + 1) / quizQuestions.length;

  const chooseOption = (optionId: string) => {
    setAnswers((current) => ({ ...current, [question.id]: optionId }));
  };

  const computeScores = () => {
    return quizQuestions.reduce((accumulator, quizQuestion) => {
      const answerId = answers[quizQuestion.id];
      const option = quizQuestion.options.find((item) => item.id === answerId);

      if (!option) {
        return accumulator;
      }

      return addScores(accumulator, option.scores);
    }, emptyScores());
  };

  const goNext = async () => {
    if (!selectedOption) {
      return;
    }

    if (currentIndex < quizQuestions.length - 1) {
      setCurrentIndex((value) => value + 1);
      return;
    }

    const profileId = determineProfile(computeScores());
    await setQuizResult(profileId);
    router.replace('/(tabs)/quiz/result');
  };

  const goBack = () => {
    if (currentIndex === 0) {
      router.back();
      return;
    }

    setCurrentIndex((value) => value - 1);
  };

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ paddingBottom: 34 }} showsVerticalScrollIndicator={false}>
        <AppHeader title="Quiz questions" subtitle="Answer honestly. We will shape recommendations around your response style." onBack={goBack} />
        <ProgressBar progress={progress} />
        <Text style={{ color: colors.textSecondary, marginBottom: 8 }}>{`${currentIndex + 1} of ${quizQuestions.length}`}</Text>
        <Text variant="headlineSmall" style={{ color: colors.textPrimary, fontWeight: '700', textAlign: 'center', marginBottom: 18 }}>{question.prompt}</Text>

        {question.kind === 'rating' ? (
          <View style={{ marginBottom: 18 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
              <Text style={{ color: colors.textSecondary }}>{question.leftLabel}</Text>
              <Text style={{ color: colors.textSecondary }}>{question.rightLabel}</Text>
            </View>
            <View style={{ flexDirection: 'row', gap: 10 }}>
              {question.options.map((option) => {
                const isSelected = selectedOptionId === option.id;
                return (
                  <QuizOptionCard
                    key={option.id}
                    label={option.label}
                    selected={isSelected}
                    onPress={() => chooseOption(option.id)}
                  />
                );
              })}
            </View>
          </View>
        ) : null}

        {question.kind === 'choice' ? (
          <View>
            {question.options.map((option) => (
              <QuizOptionCard
                key={option.id}
                label={option.label}
                selected={selectedOptionId === option.id}
                onPress={() => chooseOption(option.id)}
              />
            ))}
          </View>
        ) : null}

        <View style={{ flexDirection: 'row', gap: 12, marginTop: 18 }}>
          <Button mode="text" onPress={goBack} style={{ flex: 1, borderRadius: 24 }}>
            Back
          </Button>
          <Button mode="contained" onPress={goNext} disabled={!selectedOption} style={{ flex: 1, borderRadius: 24 }}>
            {currentIndex === quizQuestions.length - 1 ? 'Finish' : 'Next'}
          </Button>
        </View>
      </ScrollView>
    </Screen>
  );
}
