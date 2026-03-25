import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import { colors } from '../theme/colors';
import { spacing, borderRadius } from '../theme/spacing';
import { Program } from '../types';

interface ProgramCardProps {
  program: Program;
  onPress?: () => void;
  showRanking?: boolean;
  showTitle?: boolean;
  size?: 'small' | 'medium' | 'large';
}

export const ProgramCard: React.FC<ProgramCardProps> = ({
  program,
  onPress,
  showRanking = false,
  showTitle = false,
  size = 'medium',
}) => {
  const cardWidth = size === 'small' ? 120 : size === 'large' ? 150 : 140;
  const cardHeight = size === 'small' ? 170 : size === 'large' ? 220 : 200;

  return (
    <TouchableOpacity
      style={[styles.container, { width: cardWidth }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={[styles.shadowWrapper, { height: cardHeight }]}>
        <View style={[styles.imageContainer, { height: cardHeight }]}>
          <Image
            source={{ uri: program.thumbnail }}
            style={styles.image}
            resizeMode="cover"
          />
        </View>

        {showRanking && program.ranking && (
          <View style={styles.rankingContainer}>
            {/* Outline layer */}
            <Text style={[styles.rankingText, styles.rankingOutline]}>
              {program.ranking}
            </Text>
            {/* Fill layer */}
            <Text style={[styles.rankingText, styles.rankingFill]}>
              {program.ranking}
            </Text>
          </View>
        )}
      </View>

      {showTitle && (
        <View style={styles.textContainer}>
          {program.title && (
            <Text style={styles.title} numberOfLines={2}>
              {program.title}
            </Text>
          )}
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginRight: spacing.md,
    paddingBottom: 22,
  },
  shadowWrapper: {
    borderRadius: borderRadius.lg,
    overflow: 'visible',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 8,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  imageContainer: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  rankingContainer: {
    position: 'absolute',
    bottom: -20,
    left: -4,
    zIndex: 10,
    width: 70,
    height: 80,
  },
  rankingText: {
    fontSize: 80,
    fontWeight: '900',
    fontStyle: 'italic',
    position: 'absolute',
    top: 0,
    left: 0,
  },
  rankingOutline: {
    color: '#00E676', // outline สีเขียว
    textShadowColor: '#00E676',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 16,
  },
  rankingFill: {
    color: 'white',
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 3, height: 1 },
    textShadowRadius: 2,
  },
  textContainer: {
    marginTop: spacing.xs,
    paddingHorizontal: 2,
  },
  title: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textPrimary,
    lineHeight: 16,
  },
  schedule: {
    fontSize: 11,
    color: colors.textSecondary,
    lineHeight: 15,
    marginTop: 2,
  },
});

export default ProgramCard;
