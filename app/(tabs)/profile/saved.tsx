import { router } from 'expo-router';
import { FlatList, View } from 'react-native';
import { Text } from 'react-native-paper';

import { AppHeader, EmptyState, Screen, TrackCard } from '@/components';
import { getTrackById } from '@/data';
import { colors } from '@/theme';
import { useAppState } from '@/store/AppState';

export default function SavedTracksScreen() {
  const { savedTrackIds, isTrackSaved, toggleSavedTrack } = useAppState();
  const savedTracks = savedTrackIds.map((trackId) => getTrackById(trackId)).filter(Boolean);

  return (
    <Screen>
      <FlatList
        data={savedTracks}
        keyExtractor={(item) => item!.id}
        ListHeaderComponent={
          <AppHeader title="Saved Tracks" subtitle={`${savedTracks.length} track${savedTracks.length === 1 ? '' : 's'} saved`} onBack={() => router.back()} />
        }
        contentContainerStyle={{ paddingBottom: 34 }}
        renderItem={({ item }) => (
          <TrackCard
            title={item!.title}
            summary={item!.summary}
            tags={item!.tags}
            accent={item!.accent}
            icon={item!.icon}
            saved={isTrackSaved(item!.id)}
            onPress={() => router.push(`/(tabs)/tracks/${item!.categoryId}/${item!.id}`)}
            onToggleSaved={() => toggleSavedTrack(item!.id)}
          />
        )}
        ListEmptyComponent={
          <View style={{ paddingTop: 8 }}>
            <EmptyState
              title="No saved tracks yet"
              subtitle="Bookmark tracks while browsing and they will appear here for quick access."
              icon="bookmark-outline"
              actionLabel="Explore tracks"
              onAction={() => router.push('/(tabs)/tracks')}
            />
          </View>
        }
        ItemSeparatorComponent={() => <View style={{ height: 2 }} />}
        showsVerticalScrollIndicator={false}
      />
    </Screen>
  );
}
