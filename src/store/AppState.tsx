import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react';

import { getStageLabel, getStreamLabel } from '@/data';
import { firebaseAuth, firestore, isFirebaseConfigured } from '@/firebase';
import { AppStateSnapshot, GoalValue, QuizProfileId, StageValue, StreamValue, UserProfile } from '@/types';

import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile as updateFirebaseProfile,
  User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  setDoc,
  where,
} from 'firebase/firestore';

const STORAGE_KEY = 'bridgeyear-app-state';

interface RegisterInput {
  fullName: string;
  email: string;
  password: string;
}

interface LoginInput {
  email: string;
  password: string;
}

interface OnboardingInput {
  currentStage: StageValue;
  stream: StreamValue;
  state: string;
  goal: GoalValue;
}

interface AppStateContextValue {
  hydrated: boolean;
  isLoggedIn: boolean;
  profile: UserProfile | null;
  savedTrackIds: string[];
  quizResult: QuizProfileId | null;
  quizCompletedAt: string | null;
  registerUser: (input: RegisterInput) => Promise<void>;
  loginUser: (input: LoginInput) => Promise<void>;
  logoutUser: () => Promise<void>;
  completeOnboarding: (input: OnboardingInput) => Promise<void>;
  updateProfile: (input: Partial<UserProfile>) => Promise<void>;
  setQuizResult: (quizResult: QuizProfileId) => Promise<void>;
  toggleSavedTrack: (trackId: string) => Promise<void>;
  clearSavedTrack: (trackId: string) => Promise<void>;
  isTrackSaved: (trackId: string) => boolean;
  getStageLabel: (stage: string | null | undefined) => string;
  getStreamLabel: (stream: string | null | undefined) => string;
}

const AppStateContext = createContext<AppStateContextValue | undefined>(undefined);

const initialState: AppStateSnapshot = {
  authUserId: null,
  authEmail: null,
  authToken: null,
  authPassword: null,
  profile: null,
  savedTrackIds: [],
  quizCompletedAt: null,
  quizResult: null,
};

function nowIso() {
  return new Date().toISOString();
}

function mapFirebaseProfile(data: Record<string, unknown>, user: User): UserProfile {
  return {
    id: user.uid,
    fullName: String(data.fullName ?? user.displayName ?? ''),
    email: String(data.email ?? user.email ?? ''),
    currentStage: (data.currentStage as StageValue | null) ?? null,
    stream: (data.stream as StreamValue | null) ?? null,
    state: String(data.state ?? ''),
    goal: (data.goal as GoalValue | null) ?? null,
    quizResult: (data.quizResult as QuizProfileId | null) ?? null,
    onboardingComplete: Boolean(data.currentStage || data.stream || data.state || data.goal),
  };
}

function profileToFirestore(profile: UserProfile, quizCompletedAt: string | null) {
  const timestamp = nowIso();

  return {
    fullName: profile.fullName,
    email: profile.email,
    currentStage: profile.currentStage,
    stream: profile.stream,
    state: profile.state,
    goal: profile.goal,
    quizResult: profile.quizResult,
    quizCompletedAt,
    updatedAt: timestamp,
    createdAt: timestamp,
  };
}

function restoreFirebaseAuth(state: AppStateSnapshot) {
  if (!firebaseAuth || !state.authUserId || !state.authEmail) {
    return;
  }

  if (firebaseAuth.currentUser) {
    return;
  }

  // Firebase restores the session itself; local state is kept in sync through persistence.
}

async function loadFirebaseState(user: User): Promise<AppStateSnapshot | null> {
  if (!firestore) {
    return null;
  }

  const profileRef = doc(firestore, 'profiles', user.uid);
  const savedTrackQuery = query(collection(firestore, 'saved_tracks'), where('userId', '==', user.uid));

  const [profileSnap, savedTracksSnap] = await Promise.all([getDoc(profileRef), getDocs(savedTrackQuery)]);
  const savedTrackIds = savedTracksSnap.docs.map((document) => String(document.data().trackId ?? ''));

  if (profileSnap.exists()) {
    const profileData = profileSnap.data() as Record<string, unknown>;

    return {
      ...initialState,
      authUserId: user.uid,
      authEmail: user.email ?? null,
      authToken: user.refreshToken ?? null,
      profile: mapFirebaseProfile(profileData, user),
      savedTrackIds,
      quizCompletedAt: (profileData.quizCompletedAt as string | null) ?? null,
      quizResult: (profileData.quizResult as QuizProfileId | null) ?? null,
    };
  }

  const profile: UserProfile = {
    id: user.uid,
    fullName: user.displayName ?? user.email ?? '',
    email: user.email ?? '',
    currentStage: null,
    stream: null,
    state: '',
    goal: null,
    quizResult: null,
    onboardingComplete: false,
  };

  await setDoc(profileRef, profileToFirestore(profile, null));

  return {
    ...initialState,
    authUserId: user.uid,
    authEmail: user.email ?? null,
    authToken: user.refreshToken ?? null,
    profile,
    savedTrackIds,
    quizCompletedAt: null,
    quizResult: null,
  };
}

async function upsertFirebaseProfile(profile: UserProfile, quizCompletedAt: string | null) {
  if (!firestore) {
    return;
  }

  const profileRef = doc(firestore, 'profiles', profile.id);
  const existing = await getDoc(profileRef);

  await setDoc(
    profileRef,
    {
      ...profileToFirestore(profile, quizCompletedAt),
      createdAt: existing.exists() ? (existing.data() as Record<string, unknown>).createdAt ?? nowIso() : nowIso(),
    },
    { merge: true },
  );
}

async function syncFirebaseSavedTrack(userId: string, trackId: string, shouldSave: boolean) {
  if (!firestore) {
    return;
  }

  const trackRef = doc(firestore, 'saved_tracks', `${userId}_${trackId}`);

  if (shouldSave) {
    await setDoc(trackRef, {
      userId,
      trackId,
      savedAt: nowIso(),
    });
    return;
  }

  await deleteDoc(trackRef);
}

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [state, setState] = useState<AppStateSnapshot>(initialState);

  useEffect(() => {
    let active = true;

    const loadState = async () => {
      try {
        const storedValue = await AsyncStorage.getItem(STORAGE_KEY);

        if (active && storedValue) {
          const parsed = JSON.parse(storedValue) as AppStateSnapshot;
          setState({ ...initialState, ...parsed });
          restoreFirebaseAuth(parsed);
        }
      } catch {
        // Ignore local cache errors and continue with defaults.
      } finally {
        if (active) {
          setHydrated(true);
        }
      }
    };

    loadState().catch(() => {
      if (active) {
        setHydrated(true);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)).catch(() => undefined);
  }, [hydrated, state]);

  useEffect(() => {
    if (!firebaseAuth) {
      return;
    }

    const unsubscribe = onAuthStateChanged(firebaseAuth, async (user) => {
      if (!user) {
        return;
      }

      try {
        const remoteState = await loadFirebaseState(user);

        if (remoteState) {
          setState((current) => ({ ...current, ...remoteState }));
        }
      } catch {
        // Keep local state if Firestore cannot be reached.
      }
    });

    return unsubscribe;
  }, []);

  const persist = async (updater: (current: AppStateSnapshot) => AppStateSnapshot) => {
    setState((current) => updater(current));
  };

  const getCurrentUserId = () => state.authUserId;

  const syncProfile = async (profile: UserProfile, quizCompletedAt: string | null) => {
    if (!firestore || !getCurrentUserId()) {
      return;
    }

    await upsertFirebaseProfile(profile, quizCompletedAt);
  };

  const syncSavedTrack = async (trackId: string, shouldSave: boolean) => {
    const userId = getCurrentUserId();

    if (!firestore || !userId) {
      return;
    }

    await syncFirebaseSavedTrack(userId, trackId, shouldSave);
  };

  const registerUser = async ({ fullName, email, password }: RegisterInput) => {
    const normalizedEmail = email.toLowerCase();

    if (firebaseAuth && firestore) {
      const credential = await createUserWithEmailAndPassword(firebaseAuth, normalizedEmail, password);
      const user = credential.user;

      await updateFirebaseProfile(user, { displayName: fullName });

      const profile: UserProfile = {
        id: user.uid,
        fullName,
        email: normalizedEmail,
        currentStage: null,
        stream: null,
        state: '',
        goal: null,
        quizResult: null,
        onboardingComplete: false,
      };

      await upsertFirebaseProfile(profile, null);

      await persist(() => ({
        ...initialState,
        authUserId: user.uid,
        authEmail: normalizedEmail,
        authToken: user.refreshToken ?? null,
        authPassword: null,
        profile,
      }));
      return;
    }

    const profile: UserProfile = {
      id: 'local-user',
      fullName,
      email,
      currentStage: null,
      stream: null,
      state: '',
      goal: null,
      quizResult: null,
      onboardingComplete: false,
    };

    await persist(() => ({
      ...initialState,
      authUserId: 'local-user',
      authEmail: normalizedEmail,
      authToken: null,
      authPassword: password,
      profile,
    }));
  };

  const loginUser = async ({ email, password }: LoginInput) => {
    const normalizedEmail = email.toLowerCase();

    if (firebaseAuth && firestore) {
      const credential = await signInWithEmailAndPassword(firebaseAuth, normalizedEmail, password);
      const remoteState = await loadFirebaseState(credential.user);

      if (!remoteState) {
        throw new Error('Unable to load your Firebase profile.');
      }

      await persist((current) => ({
        ...current,
        ...remoteState,
        authToken: credential.user.refreshToken ?? null,
        authPassword: null,
      }));
      return;
    }

    if (state.authEmail !== normalizedEmail || state.authPassword !== password) {
      throw new Error('Invalid email or password. Please register first or try again.');
    }

    await persist((current) => ({
      ...current,
      authUserId: current.authUserId ?? 'local-user',
      authEmail: normalizedEmail,
      authToken: null,
      authPassword: password,
    }));
  };

  const logoutUser = async () => {
    if (firebaseAuth) {
      await signOut(firebaseAuth);
    }

    await persist((current) => ({
      ...current,
      authUserId: null,
      authEmail: null,
      authToken: null,
      authPassword: null,
    }));
  };

  const completeOnboarding = async (input: OnboardingInput) => {
    if (!state.profile) {
      throw new Error('Register a profile before continuing.');
    }

    const nextProfile: UserProfile = {
      ...state.profile,
      currentStage: input.currentStage,
      stream: input.stream,
      state: input.state,
      goal: input.goal,
      onboardingComplete: true,
    };

    await syncProfile(nextProfile, state.quizCompletedAt);

    await persist((current) => ({
      ...current,
      profile: nextProfile,
    }));
  };

  const updateProfile = async (input: Partial<UserProfile>) => {
    if (!state.profile) {
      throw new Error('Profile not found.');
    }

    const nextProfile = { ...state.profile, ...input };

    await syncProfile(nextProfile, state.quizCompletedAt);

    await persist((current) => ({
      ...current,
      profile: nextProfile,
    }));
  };

  const setQuizResult = async (quizResult: QuizProfileId) => {
    const quizCompletedAt = nowIso();
    const nextProfile = state.profile ? { ...state.profile, quizResult } : null;

    if (nextProfile) {
      await syncProfile(nextProfile, quizCompletedAt);
    }

    await persist((current) => ({
      ...current,
      quizResult,
      quizCompletedAt,
      profile: current.profile ? { ...current.profile, quizResult } : current.profile,
    }));
  };

  const toggleSavedTrack = async (trackId: string) => {
    const isSaved = state.savedTrackIds.includes(trackId);

    await syncSavedTrack(trackId, !isSaved);

    await persist((current) => ({
      ...current,
      savedTrackIds: isSaved
        ? current.savedTrackIds.filter((savedId) => savedId !== trackId)
        : [trackId, ...current.savedTrackIds],
    }));
  };

  const clearSavedTrack = async (trackId: string) => {
    await syncSavedTrack(trackId, false);

    await persist((current) => ({
      ...current,
      savedTrackIds: current.savedTrackIds.filter((savedId) => savedId !== trackId),
    }));
  };

  const value = useMemo<AppStateContextValue>(
    () => ({
      hydrated,
      isLoggedIn: Boolean(state.profile && (state.authToken || state.authUserId || state.authPassword)),
      profile: state.profile,
      savedTrackIds: state.savedTrackIds,
      quizResult: state.quizResult,
      quizCompletedAt: state.quizCompletedAt,
      registerUser,
      loginUser,
      logoutUser,
      completeOnboarding,
      updateProfile,
      setQuizResult,
      toggleSavedTrack,
      clearSavedTrack,
      isTrackSaved: (trackId: string) => state.savedTrackIds.includes(trackId),
      getStageLabel,
      getStreamLabel,
    }),
    [hydrated, state.authUserId, state.authToken, state.authPassword, state.profile, state.savedTrackIds, state.quizResult, state.quizCompletedAt],
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const context = useContext(AppStateContext);

  if (!context) {
    throw new Error('useAppState must be used within AppStateProvider');
  }

  return context;
}
