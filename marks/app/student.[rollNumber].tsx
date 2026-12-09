import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useGradeStore } from '../store/useGradeStore';
import { useRouter } from 'expo-router';

export default function StudentDetailScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.loadingText}>Student Detail Screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    padding: 20,
  },
  loadingText: {
    color: '#64748b',
    fontSize: 18,
    textAlign: 'center',
  },
});