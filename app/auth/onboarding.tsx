import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { Button, Menu, Text, TextInput } from 'react-native-paper';

import { AppHeader, CategoryCard, ErrorSnackbar, ProgressBar, QuizOptionCard, Screen } from '@/components';
import { colors } from '@/theme';
import { GoalValue, StageValue, StreamValue } from '@/types';
import { useAppState } from '@/store/AppState';

const stageOptions: Array<{ value: StageValue; title: string; subtitle: string }> = [
  { value: 'class-10', title: 'Class 10', subtitle: 'Currently studying' },
  { value: 'class-12', title: 'Class 12', subtitle: 'Currently studying' },
  { value: 'after-class-10', title: 'After Class 10', subtitle: 'Looking for next step' },
  { value: 'after-class-12', title: 'After Class 12', subtitle: 'Looking for next step' },
  { value: 'graduate', title: 'Graduate', subtitle: 'Completed degree' },
  { value: 'working-professional', title: 'Working Professional', subtitle: 'Exploring further studies' },
];

const streamOptions: Array<{ value: StreamValue; title: string; icon: string }> = [
  { value: 'science', title: 'Science & Technology', icon: '🔬' },
  { value: 'commerce', title: 'Commerce & Business', icon: '💼' },
  { value: 'arts', title: 'Arts & Humanities', icon: '🎨' },
  { value: 'medical', title: 'Medical & Health', icon: '🏥' },
  { value: 'law', title: 'Law & Governance', icon: '⚖️' },
  { value: 'not-sure', title: 'Not Sure Yet', icon: '🤔' },
];

const goalOptions: Array<{ value: GoalValue; title: string }> = [
  { value: 'college', title: 'Get into a good college' },
  { value: 'entrance-exam', title: 'Crack an entrance exam (JEE / NEET / CUET etc.)' },
  { value: 'government-job', title: 'Find a stable government job' },
  { value: 'skill', title: 'Learn a skill or get certified' },
  { value: 'exploring', title: 'Still exploring options' },
];

const states = [
  'Andhra Pradesh',
  'Assam',
  'Bihar',
  'Delhi',
  'Gujarat',
  'Haryana',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Tamil Nadu',
  'Telangana',
  'Uttar Pradesh',
  'West Bengal',
];

export default function OnboardingScreen() {
  const { completeOnboarding, profile } = useAppState();
  const [step, setStep] = useState(0);
  const [currentStage, setCurrentStage] = useState<StageValue | null>(profile?.currentStage ?? null);
  const [stream, setStream] = useState<StreamValue | null>(profile?.stream ?? null);
  const [stateValue, setStateValue] = useState(profile?.state ?? '');
  const [goal, setGoal] = useState<GoalValue | null>(profile?.goal ?? null);
  const [stateMenuVisible, setStateMenuVisible] = useState(false);
  const [error, setError] = useState('');
  const [snackbar, setSnackbar] = useState('');

  const selectedStateSuggestion = useMemo(() => states.filter((item) => item.toLowerCase().includes(stateValue.toLowerCase())).slice(0, 6), [stateValue]);
  const progress = (step + 1) / 4;

  const next = async () => {
    if (step === 0 && !currentStage) {
      setError('Select your current stage to continue.');
      return;
    }
    if (step === 1 && !stream) {
      setError('Select your interest area to continue.');
      return;
    }
    if (step === 2 && !stateValue.trim()) {
      setError('Enter your state or choose a suggestion.');
      return;
    }
    if (step === 3 && !goal) {
      setError('Select a goal to finish onboarding.');
      return;
    }

    setError('');

    if (step < 3) {
      setStep((value) => value + 1);
      return;
    }

    try {
      await completeOnboarding({
        currentStage: currentStage!,
        stream: stream!,
        state: stateValue.trim(),
        goal: goal!,
      });
      router.replace('/(tabs)/tracks');
    } catch (onboardingError) {
      setSnackbar(onboardingError instanceof Error ? onboardingError.message : 'Unable to save your profile.');
    }
  };

  const back = () => {
    if (step > 0) {
      setStep((value) => value - 1);
    }
  };

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ paddingBottom: 34 }} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <AppHeader title="Student info" subtitle="Tell us a little about yourself so we can personalise tracks and quiz results." />
        <ProgressBar progress={progress} />
        <Text style={{ color: colors.textSecondary, marginBottom: 18 }}>{`Step ${step + 1} of 4`}</Text>

        {step === 0 ? (
          <View>
            <Text variant="headlineSmall" style={{ fontWeight: '700', color: colors.textPrimary, marginBottom: 14 }}>What stage are you at right now?</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
              {stageOptions.map((option) => (
                <View key={option.value} style={{ width: '48%' }}>
                  <CategoryCard
                    badge={option.title.slice(0, 2).toUpperCase()}
                    title={option.title}
                    subtitle={option.subtitle}
                    selected={currentStage === option.value}
                    onPress={() => setCurrentStage(option.value)}
                  />
                </View>
              ))}
            </View>
          </View>
        ) : null}

        {step === 1 ? (
          <View>
            <Text variant="headlineSmall" style={{ fontWeight: '700', color: colors.textPrimary, marginBottom: 14 }}>Which area interests you most?</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
              {streamOptions.map((option) => (
                <View key={option.value} style={{ width: '48%' }}>
                  <CategoryCard
                    badge={option.icon}
                    title={option.title}
                    subtitle={option.value === 'not-sure' ? 'We can help you narrow it down' : 'Tap to select'}
                    selected={stream === option.value}
                    onPress={() => setStream(option.value)}
                  />
                </View>
              ))}
            </View>
          </View>
        ) : null}

        {step === 2 ? (
          <View>
            <Text variant="headlineSmall" style={{ fontWeight: '700', color: colors.textPrimary, marginBottom: 14 }}>Which state are you from?</Text>
            <Menu
              visible={stateMenuVisible}
              onDismiss={() => setStateMenuVisible(false)}
              anchor={
                <TextInput
                  label="State / location"
                  mode="outlined"
                  value={stateValue}
                  onFocus={() => setStateMenuVisible(true)}
                  onChangeText={(value) => {
                    setStateValue(value);
                    setStateMenuVisible(true);
                  }}
                  right={<TextInput.Icon icon="menu-down" />}
                />
              }
            >
              {selectedStateSuggestion.map((item) => (
                <Menu.Item
                  key={item}
                  onPress={() => {
                    setStateValue(item);
                    setStateMenuVisible(false);
                  }}
                  title={item}
                />
              ))}
            </Menu>
            <Text style={{ color: colors.textSecondary, marginTop: 12, marginBottom: 14 }}>We will use this to surface state-specific colleges, entrance exams, and government job information.</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {states.slice(0, 8).map((item) => (
                <Pressable key={item} onPress={() => setStateValue(item)}>
                  <Text style={{ color: colors.primary, borderColor: colors.border, borderWidth: 1, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8, overflow: 'hidden', backgroundColor: '#fff' }}>{item}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        ) : null}

        {step === 3 ? (
          <View>
            <Text variant="headlineSmall" style={{ fontWeight: '700', color: colors.textPrimary, marginBottom: 14 }}>What is your primary goal right now?</Text>
            {goalOptions.map((option) => (
              <QuizOptionCard
                key={option.value}
                label={option.title}
                selected={goal === option.value}
                onPress={() => setGoal(option.value)}
              />
            ))}
          </View>
        ) : null}

        {error ? <Text style={{ color: colors.error, marginTop: 8 }}>{error}</Text> : null}

        <View style={{ flexDirection: 'row', gap: 12, marginTop: 18 }}>
          <Button mode="text" onPress={back} disabled={step === 0} style={{ flex: 1, borderRadius: 24 }}>
            Back
          </Button>
          <Button mode="contained" onPress={next} style={{ flex: 1, borderRadius: 24 }}>
            {step === 3 ? 'Finish' : 'Next'}
          </Button>
        </View>
      </ScrollView>
      <ErrorSnackbar visible={Boolean(snackbar)} message={snackbar} onDismiss={() => setSnackbar('')} />
    </Screen>
  );
}
