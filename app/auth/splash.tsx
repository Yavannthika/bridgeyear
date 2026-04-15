import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { FlatList, ListRenderItemInfo, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import { Button, Surface, Text } from 'react-native-paper';

import { Screen } from '@/components';
import { colors } from '@/theme';

interface IntroSlide {
  id: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  title: string;
  subtitle: string;
}

const slides: IntroSlide[] = [
  {
    id: '1',
    icon: 'school',
    title: 'Find your path after school',
    subtitle: 'Personalized career guidance for every stage of education.',
  },
  {
    id: '2',
    icon: 'brain',
    title: 'Discover your strengths',
    subtitle: 'A short quiz maps your interests to practical career tracks.',
  },
  {
    id: '3',
    icon: 'map-marker-path',
    title: 'Explore category-based paths',
    subtitle: 'From Class 10 to government exams, everything is in one place.',
  },
];

export default function SplashScreen() {
  const { width } = useWindowDimensions();
  const listRef = useRef<FlatList<IntroSlide> | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const illustrationSize = Math.max(180, Math.min(236, width * 0.56));
  const iconSize = Math.max(68, Math.min(90, width * 0.22));

  const next = () => {
    if (activeIndex >= slides.length - 1) {
      router.push('/auth/register');
      return;
    }

    const nextIndex = activeIndex + 1;
    listRef.current?.scrollToIndex({ index: nextIndex, animated: true });
    setActiveIndex(nextIndex);
  };

  const renderSlide = ({ item }: ListRenderItemInfo<IntroSlide>) => {
    return (
      <View style={[styles.slide, { width }]}> 
        <View style={styles.illustrationWrap}>
          <Surface
            style={[
              styles.illustrationCircle,
              {
                width: illustrationSize,
                height: illustrationSize,
                borderRadius: illustrationSize / 2,
              },
            ]}
            elevation={1}
          >
            <MaterialCommunityIcons name={item.icon} size={iconSize} color={colors.primary} />
          </Surface>
        </View>

        <View style={[styles.textWrap, { width: Math.max(280, width - 44) }]}> 
          <Text variant="headlineMedium" style={styles.title}>
            {item.title}
          </Text>
          <Text style={styles.subtitle}>{item.subtitle}</Text>
        </View>
      </View>
    );
  };

  return (
    <Screen padded={false} contentStyle={{ paddingHorizontal: 0 }}>
      <View style={styles.container}>
        <FlatList
          ref={listRef}
          data={slides}
          keyExtractor={(item) => item.id}
          horizontal
          pagingEnabled
          decelerationRate="fast"
          getItemLayout={(_, index) => ({ length: width, offset: width * index, index })}
          bounces={false}
          showsHorizontalScrollIndicator={false}
          renderItem={renderSlide}
          onMomentumScrollEnd={(event) => {
            const width = event.nativeEvent.layoutMeasurement.width;
            const x = event.nativeEvent.contentOffset.x;
            const index = Math.round(x / width);
            setActiveIndex(index);
          }}
        />

        <View style={styles.bottomBar}>
          <View style={styles.dotRow}>
            {slides.map((slide, index) => (
              <View key={slide.id} style={[styles.dot, index === activeIndex && styles.dotActive]} />
            ))}
          </View>

          <View style={styles.navigationRow}>
            <Pressable onPress={() => router.push('/auth/login')}>
              <Text style={styles.skipText}>Skip</Text>
            </Pressable>
            <Button mode="contained" onPress={next} style={styles.nextButton}>
              {activeIndex === slides.length - 1 ? 'Get Started' : 'Next'}
            </Button>
          </View>

          {activeIndex === slides.length - 1 ? (
            <Button mode="outlined" onPress={() => router.push('/auth/login')} style={styles.loginButton}>
              Already have an account? Login
            </Button>
          ) : null}
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  slide: {
    flex: 1,
    paddingHorizontal: 22,
    justifyContent: 'center',
  },
  illustrationWrap: {
    flex: 0.58,
    alignItems: 'center',
    justifyContent: 'center',
  },
  illustrationCircle: {
    backgroundColor: '#ECF3F9',
    borderWidth: 1,
    borderColor: '#D8E6F2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textWrap: {
    flex: 0.42,
    alignItems: 'center',
    alignSelf: 'center',
    paddingHorizontal: 12,
  },
  title: {
    color: colors.textPrimary,
    textAlign: 'center',
    fontWeight: '700',
    lineHeight: 38,
  },
  subtitle: {
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 23,
    marginTop: 14,
    fontSize: 16,
  },
  bottomBar: {
    paddingHorizontal: 22,
    paddingBottom: 28,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: '#D9E4EE',
    backgroundColor: 'rgba(255,255,255,0.85)',
  },
  dotRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 18,
  },
  dot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: '#BCCAD8',
  },
  dotActive: {
    width: 24,
    backgroundColor: colors.primary,
  },
  navigationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  skipText: {
    color: colors.secondary,
    fontWeight: '600',
    fontSize: 16,
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  nextButton: {
    borderRadius: 24,
    minWidth: 132,
  },
  loginButton: {
    marginTop: 12,
    borderRadius: 24,
  },
});
