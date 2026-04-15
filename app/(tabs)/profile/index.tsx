import { router } from 'expo-router';
import { Pressable, ScrollView, Switch, View } from 'react-native';
import { Text } from 'react-native-paper';

import { AppHeader, ConfirmDialog, Screen, StatPill } from '@/components';
import { getStageLabel, getQuizProfile } from '@/data';
import { colors } from '@/theme';
import { useState } from 'react';
import { useAppState } from '@/store/AppState';

export default function ProfileHomeScreen() {
  const { profile, savedTrackIds, quizResult, logoutUser, getStreamLabel } = useAppState();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [logoutVisible, setLogoutVisible] = useState(false);

  const quizProfile = getQuizProfile(quizResult);
  const initials = profile?.fullName
    ? profile.fullName.split(' ').map((part) => part[0]).slice(0, 2).join('')
    : 'BY';

  const sections = [
    { label: 'My Information', action: () => router.push('/(tabs)/profile/edit') },
    { label: 'Saved Tracks', action: () => router.push('/(tabs)/profile/saved') },
    { label: 'My Quiz Result', action: () => router.push('/(tabs)/quiz/result') },
    { label: 'App Language', action: () => setLogoutVisible(false), trailing: 'English' },
  ];

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ paddingBottom: 34 }} showsVerticalScrollIndicator={false}>
        <AppHeader title="Profile" subtitle="Review your details, saved tracks, and preferences." />

        <View style={{ alignItems: 'center', marginBottom: 22 }}>
          <View style={{ width: 92, height: 92, borderRadius: 46, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
            <Text style={{ color: '#fff', fontSize: 28, fontWeight: '700' }}>{initials}</Text>
          </View>
          <Text variant="titleLarge" style={{ color: colors.textPrimary, fontWeight: '700' }}>{profile?.fullName ?? 'Your name'}</Text>
          <Text style={{ color: colors.textSecondary, marginTop: 4 }}>{getStageLabel(profile?.currentStage)}</Text>
          {quizResult ? (
            <Pressable onPress={() => router.push('/(tabs)/quiz/result')} style={{ marginTop: 12, backgroundColor: '#EAF2F8', borderRadius: 999, paddingHorizontal: 14, paddingVertical: 8 }}>
              <Text style={{ color: colors.primary, fontWeight: '700' }}>{quizProfile.title}</Text>
            </Pressable>
          ) : null}
        </View>

        <View style={{ flexDirection: 'row', gap: 12, marginBottom: 22 }}>
          <StatPill label="Saved Tracks" value={String(savedTrackIds.length)} />
          <StatPill label="Quiz Status" value={quizResult ? 'Completed' : 'Pending'} />
        </View>

        <View style={{ gap: 12 }}>
          <Pressable onPress={() => router.push('/(tabs)/profile/edit')} style={{ backgroundColor: '#fff', borderRadius: 18, padding: 16, borderWidth: 1, borderColor: colors.border }}>
            <Text style={{ color: colors.textPrimary, fontWeight: '700' }}>My Information</Text>
            <Text style={{ color: colors.textSecondary, marginTop: 4 }}>Update your name, stage, stream, state, and goal.</Text>
          </Pressable>
          <Pressable onPress={() => router.push('/(tabs)/profile/saved')} style={{ backgroundColor: '#fff', borderRadius: 18, padding: 16, borderWidth: 1, borderColor: colors.border }}>
            <Text style={{ color: colors.textPrimary, fontWeight: '700' }}>Saved Tracks</Text>
            <Text style={{ color: colors.textSecondary, marginTop: 4 }}>Review the tracks you bookmarked for later.</Text>
          </Pressable>
          <Pressable onPress={() => router.push('/(tabs)/quiz/result')} style={{ backgroundColor: '#fff', borderRadius: 18, padding: 16, borderWidth: 1, borderColor: colors.border }}>
            <Text style={{ color: colors.textPrimary, fontWeight: '700' }}>My Quiz Result</Text>
            <Text style={{ color: colors.textSecondary, marginTop: 4 }}>{quizResult ? 'Open your mindset profile and recommendations.' : 'Take the quiz first to unlock recommendations.'}</Text>
          </Pressable>
          <View style={{ backgroundColor: '#fff', borderRadius: 18, padding: 16, borderWidth: 1, borderColor: colors.border, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View style={{ flex: 1, paddingRight: 12 }}>
              <Text style={{ color: colors.textPrimary, fontWeight: '700' }}>Notifications</Text>
              <Text style={{ color: colors.textSecondary, marginTop: 4 }}>Toggle reminders and updates.</Text>
            </View>
            <Switch value={notificationsEnabled} onValueChange={setNotificationsEnabled} />
          </View>
          <Pressable onPress={() => setLogoutVisible(true)} style={{ backgroundColor: '#fff', borderRadius: 18, padding: 16, borderWidth: 1, borderColor: '#F2D1D1' }}>
            <Text style={{ color: colors.error, fontWeight: '700' }}>Logout</Text>
          </Pressable>
        </View>
      </ScrollView>
      <ConfirmDialog
        visible={logoutVisible}
        title="Logout"
        message="Are you sure you want to sign out of Bridgeyear?"
        confirmLabel="Logout"
        onConfirm={async () => {
          await logoutUser();
          setLogoutVisible(false);
          router.replace('/auth/login');
        }}
        onDismiss={() => setLogoutVisible(false)}
      />
    </Screen>
  );
}
