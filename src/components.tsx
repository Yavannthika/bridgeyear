import { MaterialCommunityIcons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, View, ViewStyle } from 'react-native';
import {
  Button,
  Card,
  Chip,
  Dialog,
  HelperText,
  IconButton,
  Portal,
  Snackbar,
  Surface,
  Text,
} from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors } from '@/theme';

interface ScreenProps {
  children: React.ReactNode;
  padded?: boolean;
  scrollable?: boolean;
  contentStyle?: ViewStyle;
}

export function Screen({ children, padded = true, contentStyle }: ScreenProps) {
  const insets = useSafeAreaInsets();

  return (
    <LinearGradient colors={["#F9FBFD", colors.background, '#EAF1F7']} style={styles.screen}>
      <View style={[styles.screenContent, { paddingTop: insets.top + 12 }, padded && styles.padded, contentStyle]}>
        {children}
      </View>
    </LinearGradient>
  );
}

interface AppHeaderProps {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  rightAction?: React.ReactNode;
}

export function AppHeader({ title, subtitle, onBack, rightAction }: AppHeaderProps) {
  return (
    <View style={styles.headerRow}>
      <View style={styles.headerTitleWrap}>
        <View style={styles.headerTopRow}>
          {onBack ? (
            <IconButton icon="arrow-left" onPress={onBack} iconColor={colors.primary} style={styles.backButton} />
          ) : (
            <View style={styles.backButtonPlaceholder} />
          )}
          {rightAction ?? <View style={styles.backButtonPlaceholder} />}
        </View>
        <Text variant="headlineSmall" style={styles.title}>
          {title}
        </Text>
        {subtitle ? (
          <Text variant="bodyMedium" style={styles.subtitle}>
            {subtitle}
          </Text>
        ) : null}
      </View>
    </View>
  );
}

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export function SectionHeader({ title, subtitle, action }: SectionHeaderProps) {
  return (
    <View style={styles.sectionHeader}>
      <View style={{ flex: 1 }}>
        <Text variant="titleMedium" style={styles.sectionTitle}>
          {title}
        </Text>
        {subtitle ? <Text style={styles.sectionSubtitle}>{subtitle}</Text> : null}
      </View>
      {action}
    </View>
  );
}

interface CategoryCardProps {
  badge: string;
  title: string;
  subtitle: string;
  selected?: boolean;
  onPress: () => void;
}

export function CategoryCard({ badge, title, subtitle, selected, onPress }: CategoryCardProps) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.categoryCardWrap, pressed && styles.pressed]}>
      <Surface style={[styles.categoryCard, selected && styles.categoryCardSelected]} elevation={1}>
        <View style={[styles.badgeCircle, selected && styles.badgeCircleSelected]}>
          <Text style={styles.badgeText}>{badge}</Text>
        </View>
        <Text style={styles.categoryTitle}>{title}</Text>
        <Text style={styles.categorySubtitle}>{subtitle}</Text>
      </Surface>
    </Pressable>
  );
}

interface TrackCardProps {
  title: string;
  summary: string;
  tags: string[];
  accent: string;
  icon: string;
  saved?: boolean;
  onPress: () => void;
  onToggleSaved?: () => void;
}

export function TrackCard({ title, summary, tags, accent, icon, saved, onPress, onToggleSaved }: TrackCardProps) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.trackCardWrap, pressed && styles.pressed]}>
      <Surface style={styles.trackCard} elevation={1}>
        <View style={[styles.trackAccent, { backgroundColor: accent }]}>
          <Text style={styles.trackIcon}>{icon}</Text>
        </View>
        <View style={styles.trackBody}>
          <Text style={styles.trackTitle}>{title}</Text>
          <Text style={styles.trackSummary}>{summary}</Text>
          <View style={styles.tagRow}>
            {tags.map((tag) => (
              <Chip key={tag} compact style={styles.tagChip} textStyle={styles.tagText}>
                {tag}
              </Chip>
            ))}
          </View>
        </View>
        {onToggleSaved ? (
          <IconButton
            icon={saved ? 'bookmark' : 'bookmark-outline'}
            iconColor={saved ? colors.accent : colors.textSecondary}
            onPress={onToggleSaved}
          />
        ) : null}
      </Surface>
    </Pressable>
  );
}

interface BookmarkButtonProps {
  saved: boolean;
  onPress: () => void;
}

export function BookmarkButton({ saved, onPress }: BookmarkButtonProps) {
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.spring(scale, {
      toValue: saved ? 1.08 : 1,
      useNativeDriver: true,
      speed: 15,
      bounciness: 10,
    }).start();
  }, [saved, scale]);

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <IconButton icon={saved ? 'bookmark' : 'bookmark-outline'} iconColor={saved ? colors.accent : colors.primary} onPress={onPress} />
    </Animated.View>
  );
}

interface QuizOptionCardProps {
  label: string;
  subtitle?: string;
  selected?: boolean;
  onPress: () => void;
}

export function QuizOptionCard({ label, subtitle, selected, onPress }: QuizOptionCardProps) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.optionWrap, pressed && styles.pressed]}>
      <Surface style={[styles.optionCard, selected && styles.optionCardSelected]} elevation={0}>
        <View style={styles.optionTextWrap}>
          <Text style={styles.optionTitle}>{label}</Text>
          {subtitle ? <Text style={styles.optionSubtitle}>{subtitle}</Text> : null}
        </View>
        {selected ? <MaterialCommunityIcons name="check-circle" size={22} color={colors.primary} /> : <View style={styles.optionDot} />}
      </Surface>
    </Pressable>
  );
}

interface ProgressBarProps {
  progress: number;
}

export function ProgressBar({ progress }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(progress, 1));
  return (
    <View style={styles.progressTrack}>
      <View style={[styles.progressFill, { width: `${clamped * 100}%` }]} />
    </View>
  );
}

interface EmptyStateProps {
  title: string;
  subtitle: string;
  icon?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({ title, subtitle, icon = 'star-outline', actionLabel, onAction }: EmptyStateProps) {
  return (
    <Surface style={styles.emptyState} elevation={0}>
      <MaterialCommunityIcons name={icon as never} size={54} color={colors.primary} />
      <Text style={styles.emptyTitle}>{title}</Text>
      <Text style={styles.emptySubtitle}>{subtitle}</Text>
      {actionLabel && onAction ? (
        <Button mode="contained" onPress={onAction} style={styles.emptyAction}>
          {actionLabel}
        </Button>
      ) : null}
    </Surface>
  );
}

interface LoadingOverlayProps {
  visible: boolean;
}

export function LoadingOverlay({ visible }: LoadingOverlayProps) {
  if (!visible) {
    return null;
  }

  return (
    <View style={styles.loadingOverlay}>
      <BlurView intensity={25} tint="light" style={StyleSheet.absoluteFill} />
      <Surface style={styles.loadingCard} elevation={2}>
        <MaterialCommunityIcons name="progress-clock" size={36} color={colors.primary} />
        <Text style={styles.loadingText}>Loading Bridgeyear</Text>
      </Surface>
    </View>
  );
}

interface ConfirmDialogProps {
  visible: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onDismiss: () => void;
}

export function ConfirmDialog({
  visible,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  onConfirm,
  onDismiss,
}: ConfirmDialogProps) {
  return (
    <Portal>
      <Dialog visible={visible} onDismiss={onDismiss}>
        <Dialog.Title>{title}</Dialog.Title>
        <Dialog.Content>
          <Text>{message}</Text>
        </Dialog.Content>
        <Dialog.Actions>
          <Button onPress={onDismiss}>{cancelLabel}</Button>
          <Button onPress={onConfirm} textColor={colors.error}>
            {confirmLabel}
          </Button>
        </Dialog.Actions>
      </Dialog>
    </Portal>
  );
}

interface ErrorSnackbarProps {
  visible: boolean;
  message: string;
  onDismiss: () => void;
}

export function ErrorSnackbar({ visible, message, onDismiss }: ErrorSnackbarProps) {
  return <Snackbar visible={visible} onDismiss={onDismiss} duration={3500}>{message}</Snackbar>;
}

interface MetaChipProps {
  label: string;
}

export function MetaChip({ label }: MetaChipProps) {
  return <Chip compact style={styles.metaChip}>{label}</Chip>;
}

interface StatPillProps {
  label: string;
  value: string;
}

export function StatPill({ label, value }: StatPillProps) {
  return (
    <Surface style={styles.statPill} elevation={0}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
    </Surface>
  );
}

export function HeroBanner({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <Surface style={styles.heroBanner} elevation={0}>
      <Text variant="headlineSmall" style={styles.heroTitle}>
        {title}
      </Text>
      <Text style={styles.heroSubtitle}>{subtitle}</Text>
    </Surface>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  screenContent: {
    flex: 1,
  },
  padded: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  headerRow: {
    marginBottom: 18,
  },
  headerTitleWrap: {
    gap: 8,
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    color: colors.textPrimary,
    fontWeight: '700',
  },
  subtitle: {
    color: colors.textSecondary,
  },
  backButton: {
    margin: 0,
  },
  backButtonPlaceholder: {
    width: 48,
    height: 48,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: {
    color: colors.textPrimary,
    fontWeight: '700',
  },
  sectionSubtitle: {
    color: colors.textSecondary,
    marginTop: 2,
  },
  categoryCardWrap: {
    flex: 1,
    marginBottom: 14,
  },
  categoryCard: {
    borderRadius: 18,
    paddingVertical: 20,
    paddingHorizontal: 14,
    alignItems: 'center',
    backgroundColor: colors.surface,
    minHeight: 150,
    borderWidth: 1,
    borderColor: colors.border,
  },
  categoryCardSelected: {
    borderColor: colors.primary,
    backgroundColor: '#EAF2F8',
  },
  badgeCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    marginBottom: 16,
  },
  badgeCircleSelected: {
    backgroundColor: colors.secondary,
  },
  badgeText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },
  categoryTitle: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
  },
  categorySubtitle: {
    color: colors.textSecondary,
    marginTop: 8,
    fontSize: 12,
    lineHeight: 17,
    textAlign: 'center',
  },
  trackCardWrap: {
    marginBottom: 12,
  },
  trackCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 18,
    backgroundColor: colors.surface,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
  },
  trackAccent: {
    width: 54,
    height: 54,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  trackIcon: {
    fontSize: 24,
  },
  trackBody: {
    flex: 1,
    gap: 6,
  },
  trackTitle: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  trackSummary: {
    color: colors.textSecondary,
    lineHeight: 19,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tagChip: {
    backgroundColor: '#EDF3F8',
    height: 30,
  },
  tagText: {
    fontSize: 11,
  },
  optionWrap: {
    marginBottom: 12,
  },
  optionCard: {
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  optionCardSelected: {
    borderColor: colors.primary,
    backgroundColor: '#EDF5FB',
  },
  optionTextWrap: {
    flex: 1,
    paddingRight: 12,
  },
  optionTitle: {
    color: colors.textPrimary,
    fontWeight: '600',
  },
  optionSubtitle: {
    color: colors.textSecondary,
    marginTop: 4,
    lineHeight: 18,
  },
  optionDot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: colors.border,
  },
  progressTrack: {
    height: 10,
    borderRadius: 999,
    backgroundColor: '#DDE8F0',
    overflow: 'hidden',
    marginBottom: 18,
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: colors.primary,
  },
  emptyState: {
    borderRadius: 24,
    padding: 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 10,
  },
  emptyTitle: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  emptySubtitle: {
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  emptyAction: {
    marginTop: 6,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  loadingCard: {
    borderRadius: 18,
    paddingHorizontal: 22,
    paddingVertical: 18,
    alignItems: 'center',
    gap: 10,
    backgroundColor: 'rgba(255,255,255,0.92)',
  },
  loadingText: {
    color: colors.textPrimary,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.99 }],
  },
  metaChip: {
    backgroundColor: '#EDF5FB',
  },
  statPill: {
    flex: 1,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 12,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statLabel: {
    color: colors.textSecondary,
    fontSize: 12,
  },
  statValue: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
    marginTop: 4,
  },
  heroBanner: {
    borderRadius: 24,
    padding: 20,
    backgroundColor: '#EAF2F8',
    borderWidth: 1,
    borderColor: '#D7E6F1',
    marginBottom: 18,
  },
  heroTitle: {
    color: colors.textPrimary,
    fontWeight: '700',
  },
  heroSubtitle: {
    color: colors.textSecondary,
    marginTop: 8,
    lineHeight: 20,
  },
});
