// src/screens/RingkasanMatkul.js
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { coursesData } from '../data/dummyData';

const RingkasanMatkul = () => {
  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <Text style={styles.sectionTitle}>Mata Kuliah Semester Ini</Text>
      
      {/* Me-render data menggunakan metode .map() */}
      {coursesData.map((course) => (
        <View key={course.id} style={styles.card}>
          <Text style={styles.courseName}>{course.name}</Text>
          <Text style={styles.courseDetails}>
            {course.code} • {course.sks} SKS
          </Text>
          <Text style={styles.courseLecturer}>{course.lecturer}</Text>
        </View>
      ))}
      
      {/* Watermark Identitas */}
      <View style={styles.watermarkContainer}>
        <Text style={styles.watermarkText}>Muhammad Haikhal</Text>
        <Text style={styles.watermarkText}>NPM: 233510516</Text>
      </View>
    </ScrollView>
  );
};

// ==========================================
// STYLING
// ==========================================
const styles = StyleSheet.create({
  scrollContainer: {
    padding: 20,
    paddingBottom: 40,
    backgroundColor: '#F8FAFC',
    flexGrow: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#94A3B8',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 1,
  },
  courseName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 4,
  },
  courseDetails: {
    fontSize: 13,
    color: '#64748B',
    marginBottom: 8,
  },
  courseLecturer: {
    fontSize: 13,
    fontWeight: '500',
    color: '#3B82F6', 
  },
  watermarkContainer: {
    marginTop: 30,
    alignItems: 'center',
  },
  watermarkText: {
    color: '#CBD5E1',
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 1,
  },
});

export default RingkasanMatkul;