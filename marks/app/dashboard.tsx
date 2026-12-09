import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useGradeStore } from '../store/useGradeStore';
import { useRouter } from 'expo-router';

export default function DashboardScreen() {
  const [teacherName, setTeacherName] = useState('');
  const [greeting, setGreeting] = useState('');
  const [students, setStudents] = useState([]);
  const router = useRouter();
  const store = useGradeStore();

  // Get current time-based greeting
  useEffect(() => {
    const updateGreeting = () => {
      const now = new Date();
      const hours = now.getHours();
      let newGreeting = '';
      let newTeacherName = '';

      if (hours >= 5 && hours < 12) {
        newGreeting = 'Good Morning';
      } else if (hours >= 12 && hours < 17) {
        newGreeting = 'Good Afternoon';
      } else if (hours >= 17 && hours < 21) {
        newGreeting = 'Good Evening';
      } else {
        newGreeting = 'Good Night';
      }

      const currentTeacher = store.currentTeacher;
      if (currentTeacher?.teacherName) {
        newTeacherName = currentTeacher.teacherName;
      }

      setGreeting(newGreeting);
      setTeacherName(newTeacherName);
    };

    updateGreeting();
    const interval = setInterval(updateGreeting, 60000);
    return () => clearInterval(interval);
  }, [store.currentTeacher]);

  // Load students from teacher accounts
  useEffect(() => {
    const loadedStudents = store.teacherAccounts.flatMap((teacher) => teacher.students || []);
    setStudents(loadedStudents as any);
  }, [store.teacherAccounts]);

  const navigateToCreateStudent = () => {
    router.push('/create-student');
  };

  const navigateToUpdateStudent = () => {
    router.push('/update-student');
  };

  const navigateToStudentList = () => {
    router.push('/student-list');
  };

  return (
    <View style={styles.container}>
      {/* Greeting Banner */}
      <View style={styles.greetingContainer}>
        <Text style={styles.greetingText}>{greeting}, {teacherName}</Text>
      </View>

      {/* Action Tabs */}
      <ScrollView style={styles.tabsContainer} horizontal={true} showsHorizontalScrollIndicator={false}>
        <TouchableOpacity style={styles.tabButton} onPress={navigateToCreateStudent}>
          <Text style={styles.tabText}>Create New Student Record</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabButton} onPress={navigateToUpdateStudent}>
          <Text style={styles.tabText}>Update Existing Student Record</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabButton} onPress={navigateToStudentList}>
          <Text style={styles.tabText}>Student List</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Content Area */}
      <ScrollView style={styles.contentScroll} contentContainerStyle={styles.contentPadding}>
        <Text style={styles.welcomeText}>Welcome to GradeScope Dashboard</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  greetingContainer: {
    backgroundColor: '#1e293b',
    padding: 20,
    marginBottom: 20,
  },
  greetingText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  tabsContainer: {
    marginBottom: 20,
  },
  tabButton: {
    padding: 12,
    paddingHorizontal: 20,
    backgroundColor: '#f1f5f9',
    marginRight: 10,
    borderRadius: 8,
  },
  tabText: {
    color: '#64748b',
    fontSize: 14,
    fontWeight: '500',
  },
  contentScroll: {
    flex: 1,
    padding: 20,
  },
  contentPadding: {
    padding: 10,
  },
  welcomeText: {
    fontSize: 18,
    color: '#475569',
    marginBottom: 20,
    textAlign: 'center',
  },
});