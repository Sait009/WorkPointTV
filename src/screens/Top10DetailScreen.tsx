import React from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../theme/colors';
import { spacing, borderRadius } from '../theme/spacing';
import { Header } from '../components/Header';
import { top10Programs } from '../data/mockData';
import { Program } from '../types';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_MARGIN = spacing.sm;
const NUM_COLUMNS = 3;
const CARD_WIDTH =
  (SCREEN_WIDTH - spacing.lg * 2 - CARD_MARGIN * (NUM_COLUMNS - 1)) /
  NUM_COLUMNS;

interface Top10DetailScreenProps {
  navigation?: any;
}

interface ProgramGridCardProps {
  program: Program;
  onPress: () => void;
}

const ProgramGridCard: React.FC<ProgramGridCardProps> = ({
  program,
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={styles.gridCard}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: program.thumbnail }}
          style={styles.image}
          resizeMode="cover"
        />
      </View>
    </TouchableOpacity>
  );
};

export const Top10DetailScreen: React.FC<Top10DetailScreenProps> = ({
  navigation,
}) => {
  const insets = useSafeAreaInsets();

  const handleBackPress = () => {
    navigation?.goBack();
  };

  const handleProgramPress = (programId: string) => {
    navigation?.navigate('ProgramDetail', { programId });
  };

  const renderItem = ({ item }: { item: Program }) => (
    <ProgramGridCard
      program={item}
      onPress={() => handleProgramPress(item.id)}
    />
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />
      <Header
        showBackButton
        onBackPress={handleBackPress}
        onSearchPress={() => navigation?.navigate('Search')}
      />

      <View style={[styles.content, { paddingTop: insets.top + 56 }]}>
        <Text style={styles.title}>Top10 รายการยอดนิยม</Text>

        <FlatList
          data={top10Programs}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          numColumns={NUM_COLUMNS}
          columnWrapperStyle={styles.row}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.gridContainer}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.textPrimary,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  gridContainer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: CARD_MARGIN,
  },
  gridCard: {
    width: CARD_WIDTH,
    marginBottom: spacing.sm,
  },
  imageContainer: {
    width: '100%',
    aspectRatio: 0.7,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
});

export default Top10DetailScreen;
