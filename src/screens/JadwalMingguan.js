// src/screens/JadwalMingguan.js
import { SectionList, StyleSheet, Text, View } from 'react-native';
import { schedulesData } from '../data/dummyData';

const JadwalMingguan = () => {
  // Komponen untuk me-render setiap item mata kuliah dalam jadwal
  const renderItem = ({ item }) => (
    <View style={styles.sectionItemCard}>
      <Text style={styles.scheduleName}>{item.name}</Text>
      <View style={styles.scheduleRow}>
        <Text style={styles.scheduleDetails}>{item.room}</Text>
        <Text style={styles.scheduleTime}>{item.time}</Text>
      </View>
    </View>
  );

  // Komponen untuk me-render header seksi (Nama Hari)
  const renderSectionHeader = ({ section: { title } }) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionHeaderText}>{title}</Text>
    </View>
  );

  return (
    <View style={styles.listContainer}>
      <Text style={styles.pageTitle}>
        Jadwal Kuliah Mingguan
      </Text>
      <SectionList
        sections={schedulesData}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        // Membuat header hari tetap menempel di atas saat di-scroll
        stickySectionHeadersEnabled={true} 
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 20 }}
      />
    </View>
  );
};

// ==========================================
// STYLING
// ==========================================
const styles = StyleSheet.create({
  listContainer: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  pageTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
    paddingHorizontal: 20,
    paddingTop: 20,
    marginBottom: 6,
  },
  sectionHeader: {
    backgroundColor: '#F8FAFC',
    paddingVertical: 10,
    marginTop: 10,
    marginBottom: 8,
  },
  sectionHeaderText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  sectionItemCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#3B82F6',
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#94A3B8',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  scheduleName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 8,
  },
  scheduleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  scheduleDetails: {
    fontSize: 13,
    color: '#64748B',
  },
  scheduleTime: {
    fontSize: 13,
    fontWeight: '500',
    color: '#475569',
  },
});

export default JadwalMingguan;