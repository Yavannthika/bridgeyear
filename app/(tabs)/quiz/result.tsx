import { router } from 'expo-router';
import { FlatList, View } from 'react-native';
import { Button, Chip, Text } from 'react-native-paper';

import { AppHeader, EmptyState, Screen, TrackCard } from '@/components';
import { getQuizProfile, getRecommendedTracks, quizProfiles } from '@/data';
import { colors } from '@/theme';
import { useAppState } from '@/store/AppState';

export default function QuizResultScreen() {
  const { quizResult, isTrackSaved, toggleSavedTrack } = useAppState();
  const profile = getQuizProfile(quizResult);
  const recommendedTracks = getRecommendedTracks(quizResult);

  if (!quizResult) {
    return (
      <Screen>
        <AppHeader title="Quiz result" onBack={() => router.back()} />
        <EmptyState
          title="No quiz result yet"
          subtitle="Take the quiz first to see your mindset profile and recommended tracks."
          icon="brain"
          actionLabel="Start quiz"
          onAction={() => router.push('/(tabs)/quiz/questions')}
        />
      </Screen>
    );
  }

  return (
    <Screen>
      <FlatList
        data={recommendedTracks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TrackCard
            title={item.title}
            summary={item.summary}
            tags={item.tags}
            accent={item.accent}
            icon={item.icon}
            saved={isTrackSaved(item.id)}
            onPress={() => router.push(`/(tabs)/tracks/${item.categoryId}/${item.id}`)}
            onToggleSaved={() => toggleSavedTrack(item.id)}
          />
        )}
        ListHeaderComponent={
          <View style={{ marginBottom: 18 }}>
            <AppHeader title="Your quiz result" subtitle="Based on your answers, here is the mindset profile that fits you best." onBack={() => router.back()} />
            <View style={{ backgroundColor: '#EAF2F8', borderRadius: 24, padding: 20, borderWidth: 1, borderColor: '#D7E6F1', marginBottom: 18 }}>
              <Text style={{ color: colors.accent, fontWeight: '700', marginBottom: 6 }}>Mindset profile</Text>
              <Text variant="headlineSmall" style={{ color: colors.textPrimary, fontWeight: '700' }}>{profile.title}</Text>
              <Text style={{ color: colors.textSecondary, marginTop: 10, lineHeight: 20 }}>{profile.summary}</Text>
            </View>

            <Text style={{ color: colors.textPrimary, fontWeight: '700', marginBottom: 10 }}>Strength tags</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 18 }}>
              {profile.traits.map((trait) => (
                <Chip key={trait} style={{ backgroundColor: '#EDF5FB' }}>{trait}</Chip>
              ))}
            </View>

            <Text style={{ color: colors.textPrimary, fontWeight: '700', marginBottom: 10 }}>Recommended tracks</Text>
          </View>
        }
        contentContainerStyle={{ paddingBottom: 36 }}
        ListFooterComponent={
          <View style={{ marginTop: 18, gap: 12 }}>
            <Button mode="contained" onPress={() => router.push('/(tabs)/tracks')} style={{ borderRadius: 24, paddingVertical: 6 }}>
              Explore all tracks
            </Button>
            <Button mode="outlined" onPress={() => router.push('/(tabs)/quiz/questions')} style={{ borderRadius: 24, paddingVertical: 6 }}>
              Retake quiz
            </Button>
          </View>
        }
      />
    </Screen>
  );
}
