import { Ionicons } from '@expo/vector-icons';
import { useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  FlatList,
  Platform,
  ScrollView,
  SectionList,
  StatusBar,
  StyleSheet, Text,
  TouchableOpacity,
  View
} from 'react-native';

const { width } = Dimensions.get('window');

// ==========================================
// 1. DATA STATIS (HARDCODE)
// ==========================================
const coursesData = [
  { id: '1', name: 'Pemrograman Mobile', code: 'IF-401', sks: 3, lecturer: 'Dr. Ahmad Fauzi' },
  { id: '2', name: 'Basis Data Lanjut', code: 'IF-312', sks: 3, lecturer: 'Dr. Sari Dewi' },
  { id: '3', name: 'Kecerdasan Buatan', code: 'IF-405', sks: 3, lecturer: 'Dr. Rizal Hakim' },
  { id: '4', name: 'Jaringan Komputer', code: 'IF-308', sks: 2, lecturer: 'Dr. Putri Indah' },
  { id: '5', name: 'Rekayasa Perangkat Lunak', code: 'IF-402', sks: 3, lecturer: 'Dr. Hendra Putra' },
];

const meetingsData = [
  { id: 'm1', course: 'Pemrograman Mobile', meetNum: 1, topic: 'Pengenalan React Native', date: '4 Sep 2025' },
  { id: 'm2', course: 'Basis Data Lanjut', meetNum: 1, topic: 'Review SQL Dasar', date: '5 Sep 2025' },
  { id: 'm3', course: 'Kecerdasan Buatan', meetNum: 1, topic: 'Intro AI & Machine Learning', date: '6 Sep 2025' },
  { id: 'm4', course: 'Pemrograman Mobile', meetNum: 2, topic: 'Komponen & Props', date: '11 Sep 2025' },
  { id: 'm5', course: 'Jaringan Komputer', meetNum: 1, topic: 'Topologi Jaringan', date: '12 Sep 2025' },
  { id: 'm6', course: 'Rekayasa Perangkat Lunak', meetNum: 1, topic: 'SDLC', date: '13 Sep 2025' },
  { id: 'm7', course: 'Pemrograman Mobile', meetNum: 3, topic: 'State & Lifecycle', date: '18 Sep 2025' },
  { id: 'm8', course: 'Basis Data Lanjut', meetNum: 2, topic: 'Normalisasi Database', date: '19 Sep 2025' },
  { id: 'm9', course: 'Kecerdasan Buatan', meetNum: 2, topic: 'Algoritma Pencarian', date: '20 Sep 2025' },
  { id: 'm10', course: 'Jaringan Komputer', meetNum: 2, topic: 'OSI Layer', date: '26 Sep 2025' },
];

const schedulesData = [
  {
    title: 'Senin',
    data: [
      { id: 's1', name: 'Pemrograman Mobile', room: 'Ruang A201', time: '08.00 - 10.30' },
      { id: 's2', name: 'Kecerdasan Buatan', room: 'Ruang B102', time: '13.00 - 15.30' },
    ],
  },
  {
    title: 'Selasa',
    data: [
      { id: 's3', name: 'Basis Data Lanjut', room: 'Ruang C301', time: '09.00 - 11.30' },
      { id: 's4', name: 'Jaringan Komputer', room: 'Lab Jaringan', time: '13.00 - 14.40' },
    ],
  },
  {
    title: 'Rabu',
    data: [
      { id: 's5', name: 'Rekayasa Perangkat Lunak', room: 'Ruang A301', time: '10.00 - 12.30' },
    ],
  },
];

// ==========================================
// 2. KOMPONEN HALAMAN UTAMA
// ==========================================
const RingkasanMatkul = () => (
  <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
    <Text style={styles.sectionTitle}>Mata Kuliah Semester Ini</Text>
    {coursesData.map((course) => (
      <View key={course.id} style={styles.card}>
        <View style={styles.cardHeader}>
          <Ionicons name="book" size={20} color="#3B82F6" />
          <Text style={styles.courseName}>{course.name}</Text>
        </View>
        <Text style={styles.courseDetails}>{course.code} • {course.sks} SKS</Text>
        <View style={styles.lecturerRow}>
          <Ionicons name="person-outline" size={14} color="#64748B" />
          <Text style={styles.courseLecturer}>{course.lecturer}</Text>
        </View>
      </View>
    ))}
  </ScrollView>
);

const DaftarPertemuan = () => {
  const renderItem = ({ item }) => (
    <View style={styles.flatListCard}>
      <View style={styles.cardHeader}>
        <Ionicons name="calendar" size={18} color="#10B981" />
        <Text style={styles.meetingTitle}>{item.course} - Pertemuan {item.meetNum}</Text>
      </View>
      <Text style={styles.meetingDesc}>{item.topic}</Text>
      <View style={styles.dateRow}>
        <Ionicons name="time-outline" size={14} color="#94A3B8" />
        <Text style={styles.meetingDate}>{item.date}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.listContainer}>
      <FlatList
        data={meetingsData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.listHeader}>
            <Ionicons name="layers" size={18} color="#2563EB" style={{ marginRight: 8 }} />
            <Text style={styles.listHeaderText}>Total 20 Pertemuan Semester Ganjil</Text>
          </View>
        }
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="folder-open-outline" size={48} color="#CBD5E1" />
            <Text style={styles.emptyStateText}>Belum ada data pertemuan saat ini.</Text>
          </View>
        }
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
};

const JadwalMingguan = () => {
  const renderItem = ({ item }) => (
    <View style={styles.sectionItemCard}>
      <Text style={styles.scheduleName}>{item.name}</Text>
      <View style={styles.scheduleRow}>
        <View style={styles.iconTextRow}>
          <Ionicons name="location-outline" size={14} color="#64748B" />
          <Text style={styles.scheduleDetails}>{item.room}</Text>
        </View>
        <View style={styles.iconTextRow}>
          <Ionicons name="time-outline" size={14} color="#3B82F6" />
          <Text style={styles.scheduleTime}>{item.time}</Text>
        </View>
      </View>
    </View>
  );

  const renderSectionHeader = ({ section: { title } }) => (
    <View style={styles.sectionHeaderContainer}>
      <View style={styles.sectionHeader}>
        <Ionicons name="calendar" size={16} color="#1E40AF" />
        <Text style={styles.sectionHeaderText}>{title}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.listContainer}>
      <Text style={styles.pageTitle}>Jadwal Mingguan</Text>
      <SectionList
        sections={schedulesData}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        stickySectionHeadersEnabled={false} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 40 }}
      />
    </View>
  );
};

// ==========================================
// 3. NAVIGASI & ENTRY POINT UTAMA
// ==========================================
export default function App() {
  const [activeTab, setActiveTab] = useState('ringkasan');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  const slideAnim = useRef(new Animated.Value(-width)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const toggleSidebar = (open) => {
    if (open) {
      setIsSidebarOpen(true);
      Animated.parallel([
        Animated.timing(slideAnim, { toValue: 0, duration: 250, useNativeDriver: true }),
        Animated.timing(fadeAnim, { toValue: 1, duration: 250, useNativeDriver: true }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(slideAnim, { toValue: -width, duration: 200, useNativeDriver: true }),
        Animated.timing(fadeAnim, { toValue: 0, duration: 200, useNativeDriver: true }),
      ]).start(() => setIsSidebarOpen(false));
    }
  };

  const handleMenuSelect = (tab) => {
    setActiveTab(tab);
    toggleSidebar(false);
  };

  return (
    <View style={styles.rootContainer}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent={true} />
      
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.menuButton} onPress={() => toggleSidebar(true)}>
          <Ionicons name="menu" size={26} color="#444746" />
        </TouchableOpacity>
        <Text style={styles.topBarTitle}>Sistem Jadwal Kuliah</Text>
        <View style={{ width: 28 }}></View>
      </View>

      <View style={styles.mainContent}>
        {activeTab === 'ringkasan' ? <RingkasanMatkul /> : null}
        {activeTab === 'pertemuan' ? <DaftarPertemuan /> : null}
        {activeTab === 'jadwal' ? <JadwalMingguan /> : null}
      </View>

      {isSidebarOpen ? (
        <View style={styles.sidebarWrapper}>
          <Animated.View style={[styles.sidebarBackdrop, { opacity: fadeAnim }]}>
            <TouchableOpacity style={{ flex: 1 }} activeOpacity={1} onPress={() => toggleSidebar(false)} />
          </Animated.View>

          <Animated.View style={[styles.sidebarContent, { transform: [{ translateX: slideAnim }] }]}>
            
            <View style={styles.sidebarTop}>
              <Text style={styles.sidebarBrandText}>Jadwal.io</Text>
            </View>
            
            <View style={styles.sidebarMenu}>
              <TouchableOpacity 
                style={[styles.sidebarMenuItem, activeTab === 'ringkasan' ? styles.sidebarMenuItemActive : null]} 
                onPress={() => handleMenuSelect('ringkasan')}
              >
                <Ionicons name={activeTab === 'ringkasan' ? "book" : "book-outline"} size={22} color={activeTab === 'ringkasan' ? '#041E49' : '#444746'} />
                <Text style={[styles.sidebarMenuText, activeTab === 'ringkasan' ? styles.sidebarMenuTextActive : null]}>Ringkasan Matkul</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.sidebarMenuItem, activeTab === 'pertemuan' ? styles.sidebarMenuItemActive : null]} 
                onPress={() => handleMenuSelect('pertemuan')}
              >
                <Ionicons name={activeTab === 'pertemuan' ? "calendar" : "calendar-outline"} size={22} color={activeTab === 'pertemuan' ? '#041E49' : '#444746'} />
                <Text style={[styles.sidebarMenuText, activeTab === 'pertemuan' ? styles.sidebarMenuTextActive : null]}>Daftar Pertemuan</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.sidebarMenuItem, activeTab === 'jadwal' ? styles.sidebarMenuItemActive : null]} 
                onPress={() => handleMenuSelect('jadwal')}
              >
                <Ionicons name={activeTab === 'jadwal' ? "time" : "time-outline"} size={22} color={activeTab === 'jadwal' ? '#041E49' : '#444746'} />
                <Text style={[styles.sidebarMenuText, activeTab === 'jadwal' ? styles.sidebarMenuTextActive : null]}>Jadwal Mingguan</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.sidebarFooter}>
              <View style={styles.profileAvatar}>
                <Text style={styles.profileInitial}>M</Text>
              </View>
              <View style={styles.profileInfo}>
                <Text style={styles.profileName}>Muhammad Haikhal</Text>
                <Text style={styles.profileNpm}>Teknik Informatika UIR</Text>
              </View>
            </View>

          </Animated.View>
        </View>
      ) : null}

      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('ringkasan')}>
          <Ionicons name={activeTab === 'ringkasan' ? 'book' : 'book-outline'} size={22} color={activeTab === 'ringkasan' ? '#3B82F6' : '#94A3B8'} />
          <Text style={[styles.navText, activeTab === 'ringkasan' ? styles.navTextActive : null]}>Ringkasan</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('pertemuan')}>
          <Ionicons name={activeTab === 'pertemuan' ? 'calendar' : 'calendar-outline'} size={22} color={activeTab === 'pertemuan' ? '#3B82F6' : '#94A3B8'} />
          <Text style={[styles.navText, activeTab === 'pertemuan' ? styles.navTextActive : null]}>Pertemuan</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('jadwal')}>
          <Ionicons name={activeTab === 'jadwal' ? 'time' : 'time-outline'} size={22} color={activeTab === 'jadwal' ? '#3B82F6' : '#94A3B8'} />
          <Text style={[styles.navText, activeTab === 'jadwal' ? styles.navTextActive : null]}>Jadwal</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ==========================================
// 4. STYLING UI/UX GEMINI STYLE
// ==========================================
const styles = StyleSheet.create({
  rootContainer: { flex: 1, backgroundColor: '#F9FAFA' },
  topBar: {
    flexDirection: 'row', justifyContent: 'space-between',
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 24) + 12 : 12,
    paddingBottom: 16, paddingHorizontal: 20, backgroundColor: '#FFFFFF',
    alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#F1F5F9',
  },
  menuButton: { padding: 4 },
  topBarTitle: { fontSize: 18, fontWeight: '600', color: '#1F1F1F' },
  mainContent: { flex: 1, backgroundColor: '#F9FAFA' },
  scrollContainer: { padding: 20, paddingBottom: 40, flexGrow: 1 },
  listContainer: { flex: 1, backgroundColor: '#F9FAFA' },
  
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#1F1F1F', marginBottom: 16 },
  pageTitle: { fontSize: 18, fontWeight: '700', color: '#1F1F1F', paddingHorizontal: 20, paddingTop: 20, paddingBottom: 5 },
  
  card: {
    backgroundColor: '#FFFFFF', padding: 16, borderRadius: 16, marginBottom: 12,
    borderWidth: 1, borderColor: '#E1E3E1',
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  courseName: { fontSize: 16, fontWeight: '600', color: '#1F1F1F', marginLeft: 8 },
  courseDetails: { fontSize: 13, color: '#444746', marginBottom: 10, marginLeft: 28 },
  lecturerRow: { flexDirection: 'row', alignItems: 'center', marginLeft: 28 },
  courseLecturer: { fontSize: 13, fontWeight: '500', color: '#444746', marginLeft: 6 },
  
  flatListCard: { paddingVertical: 14, paddingHorizontal: 20, backgroundColor: '#FFFFFF' },
  meetingTitle: { fontSize: 15, fontWeight: '600', color: '#1F1F1F', marginLeft: 8 },
  meetingDesc: { fontSize: 14, color: '#444746', marginTop: 4, marginLeft: 26 },
  dateRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6, marginLeft: 26 },
  meetingDate: { fontSize: 12, color: '#747775', marginLeft: 6 },
  
  listHeader: {
    flexDirection: 'row', backgroundColor: '#E8F0FE', paddingVertical: 12,
    marginHorizontal: 20, marginVertical: 16, borderRadius: 12, justifyContent: 'center',
  },
  listHeaderText: { fontSize: 14, fontWeight: '600', color: '#041E49' },
  separator: { height: 1, backgroundColor: '#E1E3E1', marginHorizontal: 20 },
  emptyState: { padding: 40, alignItems: 'center' },
  emptyStateText: { color: '#747775', fontStyle: 'italic', marginTop: 10 },
  
  sectionHeaderContainer: { paddingTop: 15, paddingBottom: 8 },
  sectionHeader: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#D3E3FD',
    paddingVertical: 8, paddingHorizontal: 16, borderRadius: 24, alignSelf: 'flex-start',
  },
  sectionHeaderText: { fontSize: 14, fontWeight: '700', color: '#041E49', marginLeft: 8 },
  
  sectionItemCard: {
    backgroundColor: '#FFFFFF', padding: 16, borderRadius: 16, marginBottom: 10,
    borderWidth: 1, borderColor: '#E1E3E1',
  },
  scheduleName: { fontSize: 15, fontWeight: '600', color: '#1F1F1F', marginBottom: 10 },
  scheduleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  iconTextRow: { flexDirection: 'row', alignItems: 'center' },
  scheduleDetails: { fontSize: 13, color: '#444746', marginLeft: 4 },
  scheduleTime: { fontSize: 13, fontWeight: '600', color: '#0B57D0', marginLeft: 4 },
  
  /* Sidebar Gemini Style */
  sidebarWrapper: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 100 },
  sidebarBackdrop: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0, 0, 0, 0.4)' },
  sidebarContent: {
    position: 'absolute', top: 0, left: 0, bottom: 0, width: width * 0.75,
    backgroundColor: '#F0F4F9',
    borderTopRightRadius: 24, borderBottomRightRadius: 24,
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 24) + 20 : 50,
  },
  sidebarTop: { paddingHorizontal: 24, paddingBottom: 24 },
  sidebarBrandText: { fontSize: 20, fontWeight: '600', color: '#1F1F1F' },
  
  sidebarMenu: { paddingHorizontal: 12, flex: 1 },
  sidebarMenuItem: { 
    flexDirection: 'row', alignItems: 'center', 
    paddingVertical: 14, paddingHorizontal: 16, 
    borderRadius: 50,
    marginBottom: 4 
  },
  sidebarMenuItemActive: { backgroundColor: '#D3E3FD' },
  sidebarMenuText: { fontSize: 14, fontWeight: '500', color: '#444746', marginLeft: 16 },
  sidebarMenuTextActive: { color: '#041E49', fontWeight: '700' },

  sidebarFooter: {
    flexDirection: 'row', alignItems: 'center', 
    paddingHorizontal: 20, paddingTop: 20,
    paddingBottom: Platform.OS === 'android' ? 60 : 30, 
    borderTopWidth: 1, borderColor: '#E1E3E1',
    backgroundColor: '#F0F4F9', borderBottomRightRadius: 24,
  },
  profileAvatar: {
    width: 36, height: 36, borderRadius: 18, backgroundColor: '#A8C7FA',
    alignItems: 'center', justifyContent: 'center', marginRight: 12,
  },
  profileInitial: { fontSize: 16, fontWeight: '700', color: '#041E49' },
  profileInfo: { flex: 1 },
  profileName: { fontSize: 14, fontWeight: '600', color: '#1F1F1F' },
  profileNpm: { fontSize: 12, color: '#444746', marginTop: 2 },

  /* Bottom Nav */
  bottomNav: {
    flexDirection: 'row', backgroundColor: '#FFFFFF',
    paddingBottom: Platform.OS === 'android' ? 55 : 20, paddingTop: 12,
    borderTopWidth: 1, borderTopColor: '#F1F5F9',
  },
  navItem: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  navText: { fontSize: 12, fontWeight: '500', color: '#747775', marginTop: 4 },
  navTextActive: { color: '#0B57D0', fontWeight: '700' },
});