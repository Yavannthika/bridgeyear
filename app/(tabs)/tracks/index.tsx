import { router } from 'expo-router';
import { ScrollView, View } from 'react-native';
import { Text } from 'react-native-paper';

import { AppHeader, CategoryCard, Screen } from '@/components';
import { categories, getTracksForCategory } from '@/data';
import { colors } from '@/theme';
import { useAppState } from '@/store/AppState';

function getCategoryPathPreview(categoryId: string, defaultSubtitle: string) {
  const categoryTracks = getTracksForCategory(categoryId);

  if (categoryTracks.length === 0) {
    return `${defaultSubtitle} • Paths coming soon`;
  }

  const previewTitles = categoryTracks
    .slice(0, 2)
    .map((track) => track.title)
    .join(' • ');

  if (categoryTracks.length > 2) {
    return `${previewTitles} +${categoryTracks.length - 2} more`;
  }

  return previewTitles;
}

export default function TracksHomeScreen() {
  const { profile, getStageLabel } = useAppState();
  const stageLabel = getStageLabel(profile?.currentStage);

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ paddingBottom: 34 }} showsVerticalScrollIndicator={false}>
        <AppHeader title="Explore Tracks" subtitle={profile?.onboardingComplete ? `Paths for ${stageLabel} students` : 'Personalised tracks for every stage'} />
        <View style={{ marginBottom: 18 }}>
          <Text variant="headlineSmall" style={{ color: colors.textPrimary, fontWeight: '700' }}>
            Find the right path after school
          </Text>
          <Text style={{ color: colors.textSecondary, marginTop: 8, lineHeight: 20 }}>
            Browse the categories below to discover education routes, exams, and career support tailored to your journey.
          </Text>
        </View>

        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          {categories.map((category) => (
            <View key={category.id} style={{ width: '48%' }}>
              <CategoryCard
                badge={category.badge}
                title={category.title}
                subtitle={getCategoryPathPreview(category.id, category.subtitle)}
                onPress={() => router.push(`/(tabs)/tracks/${category.id}`)}
              />
            </View>
          ))}
        </View>
      </ScrollView>
    </Screen>
  );
}
