import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable, Alert, ScrollView } from 'react-native';
import { useGradeStore } from '../store/useGradeStore';
import { useRouter } from 'expo-router';

export default function CreateStudentScreen() {
  const [studentName, setStudentName] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const router = useRouter();
  const store = useGradeStore();

  const handleCreateStudent = () => {
    const trimmedRollNumber = rollNumber.trim();

    // Check for duplicate roll number (case-insensitive)
    const rollExists = store.teacherAccounts.flatMap((teacher) => teacher.students || []).some(
      (student) => student.rollNumber.trim().toLowerCase() === trimmedRollNumber.toLowerCase()
    );

    if (rollExists) {
      Alert.alert('Duplicate Roll Number', 'A student with this roll number already exists. You can update this student\'s report but you cannot store 2 student details with the same roll number.');
      return;
    }

    // Create new student record
    const newStudent = {
      id: Date.now().toString(),
      name: studentName.trim(),
      rollNumber: trimmedRollNumber,
      tests: [],
    };

    // Add student to the first teacher's account (simplified)
    store.addStudentToTeacher(store.currentTeacher?.username || '', newStudent);

    Alert.alert('Student Created', `Student ${studentName.trim()} with roll number ${trimmedRollNumber} has been added successfully!`);
    setStudentName('');
    setRollNumber('');
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Create New Student Record</Text>

      <View style={styles.inputGroup}>
        <Text style={styles.inputLabel}>Student Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter student full name"
          value={studentName}
          onChangeText={setStudentName}
          autoCapitalize="words"
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.inputLabel}>Roll Number</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter roll number"
          value={rollNumber}
          onChangeText={setRollNumber}
          autoCapitalize="none"
        />
      </View>

      <View style={styles.buttonGroup}>
        <Pressable style={styles.createButton} onPress={handleCreateStudent}>
          <Text style={styles.createButtonText}>Create Student Record</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 24,
    textAlign: 'center',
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
  buttonGroup: {
    marginTop: 20,
  },
  createButton: {
    backgroundColor: '#3b82f6',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  createButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});