import React, { useRef } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Image,
  Animated,
} from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import LinearGradient from 'react-native-linear-gradient';

// Components
import { Header } from '../components/Header';
import { LiveBanner } from '../components/LiveBanner';
import { SectionHeader } from '../components/SectionHeader';
import { ProgramCard } from '../components/ProgramCard';
import { VideoCard } from '../components/VideoCard';
import { FeaturedCarousel } from '../components/FeaturedCarousel';
import { MusicCard } from '../components/MusicCard';
import { NewsCard } from '../components/NewsCard';
import { SocialLinks } from '../components/SocialLinks';

// Data
import {
  liveProgram,
  top10Programs,
  featuredVideos,
  replayPrograms,
  singingContestPrograms,
  sitcomPrograms,
  latestMusic,
  newsItems,
} from '../data/mockData';

interface HomeScreenProps {
  navigation?: any;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const handleSeeMoreTop10 = () => {
    navigation?.navigate('Top10Detail');
  };

  const scrollY = useRef(new Animated.Value(0)).current;

  const headerBgColor = scrollY.interpolate({
    inputRange: [0, 250],
    outputRange: ['rgba(0,0,0,0)', 'rgba(0,0,0,1)'],
    extrapolate: 'clamp',
  });

  const handleProgramPress = (programId: string) => {
    navigation?.navigate('ProgramDetail', { programId });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />
      <Header
        headerBgColor={headerBgColor}
        onMenuPress={() => {}}
        onSearchPress={() => navigation?.navigate('Search')}
      />

      <Animated.ScrollView
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false },
        )}
        scrollEventThrottle={16}
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Live Banner */}
        <LiveBanner program={liveProgram} onPress={() => {}} />

        {/* Channel Banner */}
        <TouchableOpacity
          activeOpacity={0.9}
          style={styles.channelBannerWrapper}
        >
          <Image
            source={require('../assets/images/workpoint23.png')}
            style={styles.channelBannerImage}
            resizeMode="contain"
          />
        </TouchableOpacity>

        {/* Top 10 Section */}
        <SectionHeader
          title="Top10 รายการยอดนิยม"
          onSeeMorePress={handleSeeMoreTop10}
        />
        <FlatList
          data={top10Programs.slice(0, 10)}
          renderItem={({ item }) => (
            <ProgramCard
              program={item}
              showRanking
              onPress={() => handleProgramPress(item.id)}
            />
          )}
          keyExtractor={item => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
        />

        {/* Featured Videos Section */}
        <SectionHeader title="วิดีโอแนะนำ" showSeeMore={false} />
        <FeaturedCarousel items={featuredVideos} onItemPress={() => {}} />

        {/* Replay Section */}
        <LinearGradient
          colors={['#023D3F', '#35154D']}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={styles.replayGradient}
        >
          <SectionHeader
            title="รายการย้อนหลังล่าสุด"
            backgroundColor="transparent"
            onSeeMorePress={() => navigation?.navigate('ReplayList')}
          />

          <FlatList
            data={replayPrograms}
            renderItem={({ item }) => (
              // เพิ่ม width/height ให้ใหญ่ขึ้นและ VideoCard จะแสดง title ด้านล่างเอง
              <VideoCard
                video={item}
                width={180}
                height={105}
                onPress={() => {}}
              />
            )}
            keyExtractor={item => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
          />
        </LinearGradient>

        {/* Singing Contest Section */}
        <SectionHeader
          title="ประกวดร้องเพลง"
          onSeeMorePress={() => navigation?.navigate('SingingContestList')}
        />
        <FlatList
          data={singingContestPrograms}
          renderItem={({ item }) => (
            <ProgramCard
              program={item}
              showTitle // แสดง title + เวลาด้านล่างการ์ด
              onPress={() => handleProgramPress(item.id)}
            />
          )}
          keyExtractor={item => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
        />

        {/* Sitcom Section */}
        <LinearGradient
          colors={['#5C1A8E', '#1A237E', '#1565C0', '#F9A825']}
          locations={[0, 0.35, 0.65, 1]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={styles.sitcomGradient}
        >
          <SectionHeader
            title="รายการซิทคอม"
            backgroundColor="transparent"
            onSeeMorePress={() => navigation?.navigate('SitcomList')}
          />

          <FlatList
            data={sitcomPrograms}
            renderItem={({ item }) => (
              <View style={styles.programCardContainer}>
                <ProgramCard
                  program={item}
                  size="large"
                  onPress={() => handleProgramPress(item.id)}
                />
              </View>
            )}
            keyExtractor={item => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
          />
        </LinearGradient>

        {/* Latest Music Section */}
        <SectionHeader
          title="เพลงล่าสุด"
          onSeeMorePress={() => navigation?.navigate('MusicList')}
        />
        <FlatList
          data={latestMusic}
          renderItem={({ item }) => (
            <MusicCard music={item} onPress={() => {}} />
          )}
          keyExtractor={item => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
        />

        {/* News Section */}
        <SectionHeader
          title="ข่าวสาร"
          onSeeMorePress={() => navigation?.navigate('NewsList')}
        />
        <FlatList
          data={newsItems}
          renderItem={({ item }) => <NewsCard news={item} onPress={() => {}} />}
          keyExtractor={item => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
        />

        <View style={styles.bottomSpacer} />

        {/* Social Links */}
        <SocialLinks />
      </Animated.ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  replayGradient: {
    paddingVertical: 12,
    marginVertical: 5,
  },
  sitcomGradient: {
    paddingVertical: 15,
    marginVertical: 10,
  },
  programCardContainer: {
    paddingBottom: 4, // เผื่อ shadow Android แสดงครบ
  },
  horizontalList: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
  },
  greenSection: {
    backgroundColor: colors.sectionGreen,
    paddingBottom: spacing.lg,
    marginBottom: spacing.lg,
  },
  magentaSection: {
    backgroundColor: colors.sectionMagenta,
    paddingBottom: spacing.lg,
    marginVertical: spacing.lg,
  },
  bottomSpacer: {
    height: 60,
  },
  channelBannerWrapper: {
    marginHorizontal: 15,
    marginTop: -15,
    marginBottom: -5,
    borderRadius: 12,
    height: 90,
    justifyContent: 'center',
    backgroundColor: 'transparent',
    zIndex: 10,
  },
  channelBannerImage: { width: '100%', height: '100%' },
});

export default HomeScreen;
