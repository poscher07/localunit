import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { useGradeStore } from '../store/useGradeStore';
import { useRouter } from 'expo-router';

export default function StudentListScreen() {
  const store = useGradeStore();
  const router = useRouter();

  // Get all students from teacher accounts, sorted by roll number (numeric-aware)
  const allStudents = store.teacherAccounts.flatMap((teacher) => teacher.students || []);
  
  // Sort by roll number using numeric-aware compare
  const sortedStudents = allStudents.sort((a, b) => {
    const rollA = a.rollNumber || '';
    const rollB = b.rollNumber || '';
    return rollA.localeCompare(rollB, undefined, { numeric: true });
  });

  const viewStudentDetails = (rollNumber: string) => {
    router.push(`/student/${rollNumber}`);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Student List</Text>
      </View>
      
      {sortedStudents.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No students found. Create a new student record first.</Text>
        </View>
      ) : (
        <FlatList
          data={sortedStudents}
          renderItem={({ item }) => (
            <View style={styles.row}>
              <View style={styles.rowLeft}>
                <Text style={styles.rollNumber}>{item.rollNumber}</Text>
                <Text style={styles.studentName}>{item.name}</Text>
              </View>
              <View style={styles.rowRight}>
                <Text style={{ color: '#64748b', fontSize: 12, marginRight: 16 }}>Tests: {testsTakenCount(item.tests)}</Text>
                <TouchableOpacity style={styles.detailsButton} onPress={() => viewStudentDetails(item.rollNumber)}>
                  <Text style={styles.detailsText}>Details</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
          keyExtractor={(item) => item.rollNumber || ''}
          contentContainerStyle={styles.listContent}
        />
      )}
    </View>
  );
}

const testsTakenCount = (tests: any[]) => {
  return tests ? tests.length : 0;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    padding: 20,
    backgroundColor: '#1e293b',
    marginBottom: 20,
  },
  headerText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    color: '#64748b',
    fontSize: 16,
  },
  listContent: {
    padding: 10,
  },
  row: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    padding: 12,
    alignItems: 'center',
  },
  rowLeft: {
    flex: 1,
  },
  rollNumber: {
    fontSize: 14,
    color: '#1e293b',
    fontWeight: '500',
  },
  studentName: {
    fontSize: 14,
    color: '#475569',
    marginLeft: 8,
  },
  rowRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  testsTakenCount: {
    fontSize: 12,
    color: '#64748b',
    marginRight: 16,
  },
  detailsButton: {
    padding: 6,
  },
  detailsText: {
    color: '#3b82f6',
    fontSize: 12,
  },
});