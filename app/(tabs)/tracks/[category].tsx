import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, Pressable, View } from 'react-native';
import { Button, Chip, Text } from 'react-native-paper';

import { AppHeader, Screen, TrackCard } from '@/components';
import { getCategoryById, getTracksForCategory } from '@/data';
import { colors } from '@/theme';
import { useAppState } from '@/store/AppState';

const filters = ['All', 'Science', 'Commerce', 'Arts', 'Vocational'];

export default function TrackCategoryScreen() {
  const { category } = useLocalSearchParams<{ category: string }>();
  const { isTrackSaved, toggleSavedTrack } = useAppState();
  const [selectedFilter, setSelectedFilter] = useState('All');

  const categoryData = category ? getCategoryById(category) : undefined;
  const tracks = categoryData ? getTracksForCategory(categoryData.id) : [];

  const visibleTracks = useMemo(() => {
    if (selectedFilter === 'All') {
      return tracks;
    }

    return tracks.filter((track) => track.tags.some((tag) => tag.toLowerCase().includes(selectedFilter.toLowerCase())));
  }, [selectedFilter, tracks]);

  if (!categoryData) {
    return (
      <Screen>
        <AppHeader title="Track category" onBack={() => router.back()} />
        <Text>Category not found.</Text>
      </Screen>
    );
  }

  return (
    <Screen>
      <FlatList
        data={visibleTracks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TrackCard
            title={item.title}
            summary={item.summary}
            tags={item.tags}
            accent={item.accent}
            icon={item.icon}
            saved={isTrackSaved(item.id)}
            onPress={() => router.push(`/(tabs)/tracks/${categoryData.id}/${item.id}`)}
            onToggleSaved={() => toggleSavedTrack(item.id)}
          />
        )}
        ListHeaderComponent={
          <View style={{ marginBottom: 18 }}>
            <AppHeader title={categoryData.title} subtitle={categoryData.description} onBack={() => router.back()} />
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
              {filters.map((filter) => (
                <Chip
                  key={filter}
                  selected={selectedFilter === filter}
                  onPress={() => setSelectedFilter(filter)}
                  style={{ backgroundColor: selectedFilter === filter ? '#EAF2F8' : '#F4F7FA' }}
                >
                  {filter}
                </Chip>
              ))}
            </View>
            <Text style={{ color: colors.textSecondary, lineHeight: 20 }}>{categoryData.stageHint}</Text>
          </View>
        }
        ItemSeparatorComponent={() => <View style={{ height: 2 }} />}
        contentContainerStyle={{ paddingBottom: 36 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={{ paddingTop: 16 }}>
            <Text style={{ color: colors.textSecondary }}>No tracks match this filter yet.</Text>
            <Button mode="text" onPress={() => setSelectedFilter('All')}>Reset filter</Button>
          </View>
        }
      />
    </Screen>
  );
}
