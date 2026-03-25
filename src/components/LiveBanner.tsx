import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { LiveProgram } from '../types';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface LiveBannerProps {
  program: LiveProgram;
  onPress?: () => void;
}

const LiveIndicator = () => (
  <View style={styles.liveIndicator}>
    <View style={styles.liveDot} />
    <Text style={styles.liveText}>LIVE</Text>
  </View>
);

export const LiveBanner: React.FC<LiveBannerProps> = ({ program, onPress }) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.9}
    >
      {/* 1. รูป Thumbnail พื้นหลัง */}
      <Image
        source={{ uri: program.thumbnail }}
        style={styles.backgroundImage}
        resizeMode="cover"
      />

      {/* 2. Gradient สีดำด้านล่างเพื่อให้ตัวหนังสือชัด (Overlay) */}
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.5)', 'rgba(0,0,0,0.95)']}
        style={styles.gradientOverlay}
      />

      {/* 3. ปุ่ม LIVE ตรงกลาง (ถ้าต้องการให้เหมือนรูป f19b8a) */}
      <View style={styles.centerOverlay}>
        <LiveIndicator />
      </View>

      {/* 4. ส่วนข้อมูลรายการ (ล่างสุด) */}
      <View style={styles.infoContainer}>
        {/* แถวบน: Badge กำลังรับชม + ชื่อรายการ */}
        <View style={styles.titleRow}>
          <View style={styles.statusBadge}>
            <View style={styles.statusDot} />
            <Text style={styles.statusText}>กำลังรับชม</Text>
          </View>

          <Text style={styles.title} numberOfLines={1} ellipsizeMode="tail">
            {program.title}
          </Text>
        </View>

        {/* แถวล่าง: เวลา (สีเขียวนีออน) */}
        <View style={styles.timeRow}>
          <Text style={styles.timeLabel}>เวลา</Text>
          <Text style={styles.timeValue}>
            {program.startTime} - {program.endTime} น.
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: SCREEN_WIDTH,
    height: 460, // ปรับความสูงให้ดูเต็มตาแบบแอป Workpoint
    position: 'relative',
    backgroundColor: '#000',
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
  },
  gradientOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '45%', // ไล่เฉดดำขึ้นมาเกือบครึ่งรูป
  },
  centerOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF0000', // จุดสีแดงสด
    marginRight: 8,
  },
  liveText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  infoContainer: {
    position: 'absolute',
    bottom: 25,
    left: 16,
    right: 16,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E91E63',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    marginRight: 10,
  },
  statusDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#FFF',
    marginRight: 4,
  },
  statusText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'normal',
  },
  title: {
    color: '#FFF',
    fontSize: 22,
    fontWeight: 'bold',
    flex: 1,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 2, // ปรับให้ "เ" ตรงกับขอบ Badge ข้างบน
  },
  timeLabel: {
    color: '#00E676', // สีเขียวนีออน
    fontSize: 15,
    fontWeight: '600',
    marginRight: 6,
  },
  timeValue: {
    color: '#00E676',
    fontSize: 15,
    fontWeight: '600',
  },
});

export default LiveBanner;
