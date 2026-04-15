import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { Button, Menu, RadioButton, Text, TextInput } from 'react-native-paper';

import { AppHeader, ConfirmDialog, ErrorSnackbar, Screen } from '@/components';
import { colors } from '@/theme';
import { GoalValue, StageValue, StreamValue } from '@/types';
import { useAppState } from '@/store/AppState';

const stageOptions: Array<{ value: StageValue; label: string }> = [
  { value: 'class-10', label: 'Class 10' },
  { value: 'class-12', label: 'Class 12' },
  { value: 'after-class-10', label: 'After Class 10' },
  { value: 'after-class-12', label: 'After Class 12' },
  { value: 'graduate', label: 'Graduate' },
  { value: 'working-professional', label: 'Working Professional' },
];

const streamOptions: Array<{ value: StreamValue; label: string }> = [
  { value: 'science', label: 'Science & Technology' },
  { value: 'commerce', label: 'Commerce & Business' },
  { value: 'arts', label: 'Arts & Humanities' },
  { value: 'medical', label: 'Medical & Health' },
  { value: 'law', label: 'Law & Governance' },
  { value: 'not-sure', label: 'Not Sure Yet' },
];

const goalOptions: Array<{ value: GoalValue; label: string }> = [
  { value: 'college', label: 'Get into a good college' },
  { value: 'entrance-exam', label: 'Crack an entrance exam' },
  { value: 'government-job', label: 'Find a stable government job' },
  { value: 'skill', label: 'Learn a skill or get certified' },
  { value: 'exploring', label: 'Still exploring options' },
];

const states = ['Andhra Pradesh', 'Bihar', 'Delhi', 'Gujarat', 'Haryana', 'Karnataka', 'Kerala', 'Maharashtra', 'Punjab', 'Rajasthan', 'Tamil Nadu', 'Uttar Pradesh'];

export default function EditProfileScreen() {
  const { profile, updateProfile } = useAppState();
  const [fullName, setFullName] = useState(profile?.fullName ?? '');
  const [currentStage, setCurrentStage] = useState<StageValue | null>(profile?.currentStage ?? null);
  const [stream, setStream] = useState<StreamValue | null>(profile?.stream ?? null);
  const [stateValue, setStateValue] = useState(profile?.state ?? '');
  const [goal, setGoal] = useState<GoalValue | null>(profile?.goal ?? null);
  const [menuVisible, setMenuVisible] = useState(false);
  const [discardVisible, setDiscardVisible] = useState(false);
  const [snackbar, setSnackbar] = useState('');
  const [saving, setSaving] = useState(false);

  const isDirty = useMemo(() => {
    return (
      fullName !== (profile?.fullName ?? '') ||
      currentStage !== (profile?.currentStage ?? null) ||
      stream !== (profile?.stream ?? null) ||
      stateValue !== (profile?.state ?? '') ||
      goal !== (profile?.goal ?? null)
    );
  }, [currentStage, fullName, goal, profile?.currentStage, profile?.fullName, profile?.goal, profile?.state, profile?.stream, stateValue, stream]);

  const save = async () => {
    if (!profile) {
      setSnackbar('Profile not found.');
      return;
    }

    setSaving(true);

    try {
      await updateProfile({
        fullName: fullName.trim(),
        currentStage,
        stream,
        state: stateValue.trim(),
        goal,
      });
      router.back();
    } catch (saveError) {
      setSnackbar(saveError instanceof Error ? saveError.message : 'Unable to save changes.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ paddingBottom: 34 }} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <AppHeader title="Edit profile" subtitle="Update your stored onboarding details." onBack={() => (isDirty ? setDiscardVisible(true) : router.back())} />

        <TextInput label="Full Name" mode="outlined" value={fullName} onChangeText={setFullName} style={{ marginBottom: 14 }} />

        <Menu
          visible={menuVisible}
          onDismiss={() => setMenuVisible(false)}
          anchor={
            <TextInput
              label="Current Stage"
              mode="outlined"
              value={currentStage ? stageOptions.find((option) => option.value === currentStage)?.label ?? '' : ''}
              editable={false}
              right={<TextInput.Icon icon="menu-down" onPress={() => setMenuVisible(true)} />}
              onPressIn={() => setMenuVisible(true)}
              style={{ marginBottom: 14 }}
            />
          }
        >
          {stageOptions.map((option) => (
            <Menu.Item key={option.value} onPress={() => { setCurrentStage(option.value); setMenuVisible(false); }} title={option.label} />
          ))}
        </Menu>

        <TextInput label="State" mode="outlined" value={stateValue} onChangeText={setStateValue} style={{ marginBottom: 14 }} />
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 18 }}>
          {states.map((item) => (
            <Pressable key={item} onPress={() => setStateValue(item)}>
              <Text style={{ color: colors.primary, borderWidth: 1, borderColor: colors.border, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8, backgroundColor: '#fff' }}>{item}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={{ color: colors.textPrimary, fontWeight: '700', marginBottom: 10 }}>Stream</Text>
        <RadioButton.Group value={stream ?? ''} onValueChange={(value) => setStream(value as StreamValue)}>
          {streamOptions.map((option) => (
            <View key={option.value} style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 16, paddingHorizontal: 8, borderWidth: 1, borderColor: colors.border, marginBottom: 8 }}>
              <RadioButton value={option.value} />
              <Text>{option.label}</Text>
            </View>
          ))}
        </RadioButton.Group>

        <Text style={{ color: colors.textPrimary, fontWeight: '700', marginTop: 8, marginBottom: 10 }}>Goal</Text>
        <RadioButton.Group value={goal ?? ''} onValueChange={(value) => setGoal(value as GoalValue)}>
          {goalOptions.map((option) => (
            <View key={option.value} style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 16, paddingHorizontal: 8, borderWidth: 1, borderColor: colors.border, marginBottom: 8 }}>
              <RadioButton value={option.value} />
              <Text style={{ flex: 1 }}>{option.label}</Text>
            </View>
          ))}
        </RadioButton.Group>

        <Button mode="contained" onPress={save} loading={saving} disabled={saving} style={{ marginTop: 12, borderRadius: 24, paddingVertical: 6 }}>
          Save Changes
        </Button>
      </ScrollView>
      <ConfirmDialog
        visible={discardVisible}
        title="Discard changes?"
        message="You have unsaved changes. Leave this screen without saving?"
        confirmLabel="Discard"
        onConfirm={() => {
          setDiscardVisible(false);
          router.back();
        }}
        onDismiss={() => setDiscardVisible(false)}
      />
      <ErrorSnackbar visible={Boolean(snackbar)} message={snackbar} onDismiss={() => setSnackbar('')} />
    </Screen>
  );
}
