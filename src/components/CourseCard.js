// src/components/CourseCard.js
import { StyleSheet, Text, View } from 'react-native';

const CourseCard = ({ name, code, sks, lecturer }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.courseName}>{name}</Text>
      <Text style={styles.courseDetails}>
        {code} • {sks} SKS
      </Text>
      <Text style={styles.courseLecturer}>{lecturer}</Text>
    </View>
  );
};

// ==========================================
// STYLING
// ==========================================
const styles = StyleSheet.create({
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
});

export default CourseCard;