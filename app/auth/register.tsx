import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { Button, HelperText, Text, TextInput } from 'react-native-paper';

import { AppHeader, ErrorSnackbar, Screen } from '@/components';
import { colors } from '@/theme';
import { useAppState } from '@/store/AppState';

export default function RegisterScreen() {
  const { registerUser } = useAppState();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [snackbar, setSnackbar] = useState('');

  const nameError = useMemo(() => (fullName.trim().length > 0 && fullName.trim().length < 2 ? 'Full name must be at least 2 characters.' : ''), [fullName]);
  const emailError = useMemo(() => (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'Enter a valid email address.' : ''), [email]);
  const passwordError = useMemo(() => (password.length > 0 && password.length < 8 ? 'Password must be at least 8 characters.' : ''), [password]);
  const confirmError = useMemo(() => (confirmPassword && confirmPassword !== password ? 'Passwords do not match.' : ''), [confirmPassword, password]);

  const submit = async () => {
    if (!fullName.trim() || !email.trim() || !password || !confirmPassword) {
      setError('Please fill in all fields.');
      return;
    }

    if (nameError || emailError || passwordError || confirmError) {
      setError('Please fix the highlighted fields.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await registerUser({ fullName: fullName.trim(), email: email.trim(), password });
      router.replace('/auth/onboarding');
    } catch (registerError) {
      setSnackbar(registerError instanceof Error ? registerError.message : 'Unable to create your account.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ paddingBottom: 28 }} showsVerticalScrollIndicator={false}>
        <AppHeader title="Create account" subtitle="Set up your Bridgeyear profile in a minute." />

        <View style={{ alignItems: 'center', marginBottom: 24 }}>
          <View style={{ width: 88, height: 88, borderRadius: 26, backgroundColor: colors.secondary, alignItems: 'center', justifyContent: 'center', marginBottom: 10 }}>
            <Text style={{ color: '#fff', fontSize: 30, fontWeight: '700' }}>B</Text>
          </View>
          <Text variant="titleMedium" style={{ fontWeight: '700', color: colors.textPrimary }}>Bridgeyear</Text>
          <Text style={{ color: colors.textSecondary, marginTop: 4 }}>Personalized career guidance</Text>
        </View>

        <TextInput label="Full Name" mode="outlined" value={fullName} onChangeText={setFullName} style={{ marginBottom: 6 }} />
        <HelperText type="error" visible={Boolean(nameError)}>{nameError}</HelperText>

        <TextInput label="Email" mode="outlined" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" style={{ marginBottom: 6 }} />
        <HelperText type="error" visible={Boolean(emailError)}>{emailError}</HelperText>

        <TextInput label="Password" mode="outlined" value={password} onChangeText={setPassword} secureTextEntry style={{ marginBottom: 6 }} />
        <HelperText type="error" visible={Boolean(passwordError)}>{passwordError}</HelperText>

        <TextInput label="Confirm Password" mode="outlined" value={confirmPassword} onChangeText={setConfirmPassword} secureTextEntry style={{ marginBottom: 6 }} />
        <HelperText type="error" visible={Boolean(confirmError)}>{confirmError}</HelperText>
        <HelperText type="error" visible={Boolean(error)}>{error}</HelperText>

        <Button mode="contained" onPress={submit} loading={loading} disabled={loading} style={{ marginTop: 8, borderRadius: 24, paddingVertical: 6 }}>
          Create Account
        </Button>

        <Pressable onPress={() => router.push('/auth/login')} style={{ marginTop: 18 }}>
          <Text style={{ color: colors.textSecondary, textAlign: 'center' }}>Already have an account? <Text style={{ color: colors.primary, fontWeight: '700' }}>Login</Text></Text>
        </Pressable>
      </ScrollView>
      <ErrorSnackbar visible={Boolean(snackbar)} message={snackbar} onDismiss={() => setSnackbar('')} />
    </Screen>
  );
}
