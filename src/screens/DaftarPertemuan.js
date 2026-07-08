// src/screens/DaftarPertemuan.js
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { meetingsData } from '../data/dummyData';

const DaftarPertemuan = () => {
  // Komponen untuk me-render setiap item pertemuan
  const renderItem = ({ item }) => (
    <View style={styles.flatListCard}>
      <Text style={styles.meetingTitle}>{item.course} - Pertemuan {item.meetNum}</Text>
      <Text style={styles.meetingDesc}>{item.topic}</Text>
      <Text style={styles.meetingDate}>{item.date}</Text>
    </View>
  );

  return (
    <View style={styles.listContainer}>
      <FlatList
        data={meetingsData} // Ubah menjadi [] untuk menguji ListEmptyComponent
        renderItem={renderItem}
        // Wajib 1: keyExtractor
        keyExtractor={(item) => item.id} 
        // Wajib 2: ListHeaderComponent
        ListHeaderComponent={
          <View style={styles.listHeader}>
            <Text style={styles.listHeaderText}>Total 20 Pertemuan Semester Ganjil</Text>
          </View>
        }
        // Wajib 3: ItemSeparatorComponent
        ItemSeparatorComponent={() => <View style={styles.separator} />} 
        // Wajib 4: ListEmptyComponent
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>Belum ada data pertemuan saat ini.</Text>
          </View>
        }
        contentContainerStyle={{ paddingBottom: 20 }}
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
  flatListCard: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    backgroundColor: '#FFFFFF',
  },
  meetingTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1E293B',
  },
  meetingDesc: {
    fontSize: 14,
    color: '#475569',
    marginTop: 4,
  },
  meetingDate: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 6,
  },
  listHeader: {
    backgroundColor: '#EFF6FF',
    paddingVertical: 12,
    marginHorizontal: 20,
    marginVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#DBEAFE',
  },
  listHeaderText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2563EB',
  },
  separator: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginHorizontal: 20,
  },
  emptyState: {
    padding: 40,
    alignItems: 'center',
  },
  emptyStateText: {
    color: '#94A3B8',
    fontStyle: 'italic',
  },
});

export default DaftarPertemuan;