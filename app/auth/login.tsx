import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { Button, HelperText, Text, TextInput } from 'react-native-paper';

import { AppHeader, ErrorSnackbar, Screen } from '@/components';
import { colors } from '@/theme';
import { useAppState } from '@/store/AppState';

export default function LoginScreen() {
  const { loginUser } = useAppState();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [snackbar, setSnackbar] = useState('');

  const emailError = useMemo(() => (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'Enter a valid email address.' : ''), [email]);
  const passwordError = useMemo(() => (password.length > 0 && password.length < 8 ? 'Password must be at least 8 characters.' : ''), [password]);

  const submit = async () => {
    if (emailError || passwordError) {
      setError('Please fix the highlighted fields.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await loginUser({ email, password });
      router.replace('/');
    } catch (loginError) {
      setSnackbar(loginError instanceof Error ? loginError.message : 'Unable to login right now.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ paddingBottom: 28 }} showsVerticalScrollIndicator={false}>
        <AppHeader title="Welcome back" subtitle="Sign in to continue your guidance journey." />

        <View style={{ alignItems: 'center', marginBottom: 24 }}>
          <View style={{ width: 88, height: 88, borderRadius: 26, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', marginBottom: 10 }}>
            <Text style={{ color: '#fff', fontSize: 30, fontWeight: '700' }}>B</Text>
          </View>
          <Text variant="titleMedium" style={{ fontWeight: '700', color: colors.textPrimary }}>Bridgeyear</Text>
          <Text style={{ color: colors.textSecondary, marginTop: 4 }}>Find your path after school</Text>
        </View>

        <TextInput label="Email" mode="outlined" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" style={{ marginBottom: 6 }} />
        <HelperText type="error" visible={Boolean(emailError)}>{emailError}</HelperText>

        <TextInput label="Password" mode="outlined" value={password} onChangeText={setPassword} secureTextEntry style={{ marginBottom: 6 }} />
        <HelperText type="error" visible={Boolean(passwordError)}>{passwordError}</HelperText>
        <HelperText type="error" visible={Boolean(error)}>{error}</HelperText>

        <Button mode="contained" onPress={submit} loading={loading} disabled={loading} style={{ marginTop: 8, borderRadius: 24, paddingVertical: 6 }}>
          Login
        </Button>

        <Pressable onPress={() => setSnackbar('Password reset is not wired yet.')} style={{ marginTop: 16 }}>
          <Text style={{ color: colors.secondary, textAlign: 'center', fontWeight: '600' }}>Forgot password?</Text>
        </Pressable>

        <Pressable onPress={() => router.push('/auth/register')} style={{ marginTop: 18 }}>
          <Text style={{ color: colors.textSecondary, textAlign: 'center' }}>New here? <Text style={{ color: colors.primary, fontWeight: '700' }}>Create an account</Text></Text>
        </Pressable>
      </ScrollView>
      <ErrorSnackbar visible={Boolean(snackbar)} message={snackbar} onDismiss={() => setSnackbar('')} />
    </Screen>
  );
}
