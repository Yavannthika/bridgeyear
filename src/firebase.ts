import Constants from 'expo-constants';
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: (Constants.expoConfig?.extra?.firebaseApiKey ?? '').trim(),
  authDomain: (Constants.expoConfig?.extra?.firebaseAuthDomain ?? '').trim(),
  projectId: (Constants.expoConfig?.extra?.firebaseProjectId ?? '').trim(),
  storageBucket: (Constants.expoConfig?.extra?.firebaseStorageBucket ?? '').trim(),
  messagingSenderId: (Constants.expoConfig?.extra?.firebaseMessagingSenderId ?? '').trim(),
  appId: (Constants.expoConfig?.extra?.firebaseAppId ?? '').trim(),
  measurementId: (Constants.expoConfig?.extra?.firebaseMeasurementId ?? '').trim() || undefined,
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
    firebaseConfig.authDomain &&
    firebaseConfig.projectId &&
    firebaseConfig.appId,
);

const firebaseApp = isFirebaseConfigured ? (getApps().length ? getApp() : initializeApp(firebaseConfig)) : null;

export const firebaseAuth = firebaseApp ? getAuth(firebaseApp) : null;

export const firestore = firebaseApp ? getFirestore(firebaseApp) : null;