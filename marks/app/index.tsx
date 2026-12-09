import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useGradeStore } from '../store/useGradeStore';
import { useRouter } from 'expo-router';

export default function PlatformLauncher() {
  const router = useRouter();
  const store = useGradeStore();

  const handleAndroidSelect = () => {
    store.setSelectedPlatform('android');
    router.push('/login');
  };

  const handleWindowsSelect = () => {
    store.setSelectedPlatform('windows');
    router.push('/login');
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Student Marks Analyzer for Class Teachers</Text>
        <Text style={styles.headerSubText}>Select Your Platform</Text>
      </View>

      {/* Platform Cards */}
      <View style={styles.content}>
        {/* Android Card */}
        <Pressable style={styles.platformCard} onPress={handleAndroidSelect}>
          <View style={styles.cardIcon}>
            {/* Android icon would go here */}
          </View>
          <Text style={styles.cardTitle}>Android</Text>
          <Text style={styles.cardSubTitle}>for Student Marks</Text>
        </Pressable>

        {/* Windows Card */}
        <Pressable style={styles.platformCard} onPress={handleWindowsSelect}>
          <View style={styles.cardIcon}>
            {/* Windows icon would go here */}
          </View>
          <Text style={styles.cardTitle}>Windows</Text>
          <Text style={styles.cardSubTitle}>for Student Marks</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fafafa',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  header: {
    width: '100%',
    paddingBottom: 20,
    marginBottom: 30,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },

  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 4,
    textAlign: 'center',
  },

  headerSubText: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
  },

  content: {
    width: '100%',
    maxWidth: 360,
    gap: 20,
  },

  platformCard: {
    backgroundColor: '#ffffff',
    padding: 24,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    alignItems: 'center',
    justifyContent: 'center',
  },

  cardIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f1f5f9',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 4,
    textAlign: 'center',
  },

  cardSubTitle: {
    fontSize: 12,
    color: '#64748b',
    textAlign: 'center',
  },
});