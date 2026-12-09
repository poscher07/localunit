import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable, TouchableOpacity, Alert } from 'react-native';
import { useGradeStore } from '../store/useGradeStore';
import { useRouter } from 'expo-router';

// Teacher account interface
interface TeacherAccount {
  username: string;
  password: string;
  teacherName?: string;
}

export default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();
  const store = useGradeStore();

  const handleLogin = async () => {
    // Find the account
    const account = store.teacherAccounts.find(
      (a: TeacherAccount) => a.username === username && a.password === password
    );

    if (account) {
      store.setCurrentTeacher(account);
      store.setIsLoggedIn(true);

      // If this is a first-time teacher without teacherName, go to profile setup
      if (!account.teacherName) {
        router.push('/profile-setup');
      } else {
        router.push('/dashboard');
      }
    } else {
      Alert.alert('Account ID not found', 'The entered Username/ID was not found. Would you like to sign up for a new account?', [
        {
          text: 'Sign Up',
          onPress: () => router.push('/signup'),
          style: 'default',
        },
        {
          text: 'Try Again',
          onPress: () => setUsername(''),
          style: 'cancel',
        },
      ]);
    }
  };

  const handleSignUp = () => {
    router.push('/signup');
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Login</Text>
      </View>

      {/* Form Section */}
      <View style={styles.form}>
        {/* Username Input */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Username / ID</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your username"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
          />
        </View>

        {/* Password Input */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Password</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoCapitalize="none"
          />
        </View>

        {/* Login Button */}
        <View style={styles.buttonContainer}>
          <Pressable style={styles.loginButton} onPress={handleLogin}>
            <Text style={styles.loginButtonText}>Login</Text>
          </Pressable>
        </View>

        {/* Sign Up / Create New Account Option */}
        <TouchableOpacity style={styles.signupLink} onPress={handleSignUp}>
          <Text style={styles.signupLinkText}>
            Don't have an account?{' '}
            <Text style={styles.signupLinkTextBold}>Sign Up / Create New Account</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    padding: 20,
  },

  header: {
    width: '100%',
    padding: 20,
    backgroundColor: '#1e293b',
    marginBottom: 30,
  },

  headerText: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  form: {
    width: '100%',
    maxWidth: 360,
  },

  inputGroup: {
    marginBottom: 20,
  },

  inputLabel: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 8,
    display: 'flex',
  },

  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#1e293b',
  },

  buttonContainer: {
    marginBottom: 20,
  },

  loginButton: {
    backgroundColor: '#3b82f6',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },

  loginButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },

  signupLink: {
    marginTop: 20,
    alignItems: 'center',
  },

  signupLinkText: {
    color: '#64748b',
    fontSize: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    display: 'flex',
  },

  signupLinkTextBold: {
    color: '#3b82f6',
    fontWeight: '600',
    marginLeft: 4,
  },
});