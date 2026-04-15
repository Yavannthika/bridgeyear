import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { FlatList, ScrollView, View } from 'react-native';
import { Button, Chip, Text } from 'react-native-paper';

import { AppHeader, BookmarkButton, MetaChip, Screen, SectionHeader, TrackCard } from '@/components';
import { getCategoryById, getTrackById, getTracksForCategory } from '@/data';
import { colors } from '@/theme';
import { useAppState } from '@/store/AppState';

export default function TrackDetailScreen() {
  const { category, id } = useLocalSearchParams<{ category: string; id: string }>();
  const { isTrackSaved, toggleSavedTrack } = useAppState();

  const track = id ? getTrackById(id) : undefined;
  const categoryData = category ? getCategoryById(category) : undefined;
  const relatedTracks = track ? track.relatedTrackIds.map((trackId) => getTrackById(trackId)).filter(Boolean) : [];

  if (!track || !categoryData) {
    return (
      <Screen>
        <AppHeader title="Track detail" onBack={() => router.back()} />
        <Text>Track not found.</Text>
      </Screen>
    );
  }

  const saved = isTrackSaved(track.id);

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ paddingBottom: 36 }} showsVerticalScrollIndicator={false}>
        <AppHeader
          title={track.title}
          subtitle={categoryData.title}
          onBack={() => router.back()}
          rightAction={<BookmarkButton saved={saved} onPress={() => toggleSavedTrack(track.id)} />}
        />

        <View style={{ borderRadius: 24, backgroundColor: '#EAF2F8', padding: 20, borderWidth: 1, borderColor: '#D7E6F1', marginBottom: 18 }}>
          <Text style={{ fontSize: 42, marginBottom: 8 }}>{track.icon}</Text>
          <Text variant="headlineSmall" style={{ color: colors.textPrimary, fontWeight: '700' }}>{track.title}</Text>
          <Text style={{ color: colors.textSecondary, marginTop: 8, lineHeight: 20 }}>{track.summary}</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
            <MetaChip label={track.duration} />
            <MetaChip label={track.eligibility} />
          </View>
        </View>

        <SectionHeader title="Overview" />
        <Text style={{ color: colors.textSecondary, lineHeight: 21, marginBottom: 18 }}>{track.overview}</Text>

        <SectionHeader title="Pathway Steps" />
        <View style={{ gap: 10, marginBottom: 18 }}>
          {track.steps.map((step, index) => (
            <View key={step} style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start', backgroundColor: '#fff', borderRadius: 16, padding: 14, borderWidth: 1, borderColor: colors.border }}>
              <View style={{ width: 30, height: 30, borderRadius: 15, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ color: '#fff', fontWeight: '700' }}>{index + 1}</Text>
              </View>
              <Text style={{ color: colors.textPrimary, flex: 1, lineHeight: 19 }}>{step}</Text>
            </View>
          ))}
        </View>

        <SectionHeader title="Key Entrance Exams" />
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 18 }}>
          {track.exams.map((exam) => (
            <Chip key={exam} style={{ backgroundColor: '#EDF5FB' }}>{exam}</Chip>
          ))}
        </View>

        <SectionHeader title="Top Colleges" subtitle="Examples and common destinations" />
        <FlatList
          horizontal
          data={track.colleges}
          keyExtractor={(item) => item.name + item.location}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 12, paddingBottom: 18 }}
          renderItem={({ item }) => (
            <View style={{ width: 180, backgroundColor: '#fff', borderRadius: 18, borderWidth: 1, borderColor: colors.border, padding: 14 }}>
              <MaterialCommunityIcons name="school" size={24} color={colors.primary} />
              <Text style={{ color: colors.textPrimary, fontWeight: '700', marginTop: 12 }}>{item.name}</Text>
              <Text style={{ color: colors.textSecondary, marginTop: 6 }}>{item.location}</Text>
            </View>
          )}
        />

        <SectionHeader title="Salary Range" />
        <View style={{ backgroundColor: '#fff', borderRadius: 18, borderWidth: 1, borderColor: colors.border, padding: 16, marginBottom: 18 }}>
          <Text style={{ color: colors.textPrimary, fontWeight: '700', marginBottom: 8 }}>{track.salary}</Text>
          <View style={{ height: 10, borderRadius: 999, backgroundColor: '#DDE8F0', overflow: 'hidden' }}>
            <View style={{ width: '68%', backgroundColor: colors.accent, height: '100%' }} />
          </View>
        </View>

        <SectionHeader title="Related Tracks" />
        <View style={{ gap: 12, marginBottom: 20 }}>
          {relatedTracks.map((relatedTrack) => (
            <TrackCard
              key={relatedTrack!.id}
              title={relatedTrack!.title}
              summary={relatedTrack!.summary}
              tags={relatedTrack!.tags}
              accent={relatedTrack!.accent}
              icon={relatedTrack!.icon}
              saved={isTrackSaved(relatedTrack!.id)}
              onPress={() => router.push(`/(tabs)/tracks/${relatedTrack!.categoryId}/${relatedTrack!.id}`)}
              onToggleSaved={() => toggleSavedTrack(relatedTrack!.id)}
            />
          ))}
        </View>

        <Button mode="contained" onPress={() => toggleSavedTrack(track.id)} style={{ borderRadius: 24, paddingVertical: 6 }}>
          {saved ? 'Saved to profile' : 'Save this track'}
        </Button>
      </ScrollView>
    </Screen>
  );
}
