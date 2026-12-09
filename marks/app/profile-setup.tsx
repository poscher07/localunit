import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable, Alert } from 'react-native';
import { useGradeStore } from '../store/useGradeStore';
import { useRouter } from 'expo-router';

export default function ProfileSetupScreen() {
  const [teacherName, setTeacherName] = useState('');
  const router = useRouter();
  const store = useGradeStore();

  const handleContinue = async () => {
    if (!teacherName.trim()) {
      Alert.alert('Teacher Name Required', 'Please enter your teacher\'s full name (e.g., "Prof. Rajesh").');
      return;
    }

    // Save the teacher name to the store
    store.updateTeacherName(store.currentTeacher?.username || '', teacherName);
    store.setCurrentTeacher({ ...store.currentTeacher!, teacherName: teacherName });
    store.setIsLoggedIn(true);

    // Navigate to dashboard
    router.push('/dashboard');
  };

  // Auto-populate if teacherName already set
  React.useEffect(() => {
    if (store.currentTeacher?.teacherName) {
      setTeacherName(store.currentTeacher.teacherName);
    }
  }, [store.currentTeacher]);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Teacher Profile Setup</Text>
      </View>

      {/* Instruction and Form */}
      <View style={styles.form}>
        {/* Instruction Text */}
        <View style={styles.instruction}>
          <Text style={styles.instructionText}>
            Please enter your Teacher's Full Name for profile display and PDF report signatures
          </Text>
        </View>

        {/* Teacher Name Input */}
        <View style={styles.inputGroup}>
          <TextInput
            style={styles.input}
            placeholder="e.g., Prof. Rajesh"
            value={teacherName}
            onChangeText={setTeacherName}
            autoCapitalize="none"
          />
        </View>

        {/* Continue Button */}
        <View style={styles.buttonContainer}>
          <Pressable style={styles.continueButton} onPress={handleContinue}>
            <Text style={styles.continueButtonText}>Continue to Dashboard</Text>
          </Pressable>
        </View>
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

  instruction: {
    marginBottom: 20,
  },

  instructionText: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 12,
    textAlign: 'center',
  },

  inputGroup: {
    marginBottom: 20,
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
    marginTop: 20,
  },

  continueButton: {
    backgroundColor: '#3b82f6',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },

  continueButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});