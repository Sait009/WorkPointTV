import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';

interface SectionHeaderProps {
  title: string;
  showSeeMore?: boolean;
  onSeeMorePress?: () => void;
  backgroundColor?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  showSeeMore = true,
  onSeeMorePress,
  backgroundColor,
}) => {
  return (
    <View style={[styles.container, backgroundColor && { backgroundColor }]}>
      <Text style={styles.title}>{title}</Text>
      {showSeeMore && (
        <TouchableOpacity style={styles.seeMoreButton} onPress={onSeeMorePress}>
          <Text style={styles.seeMoreText}>ดูเพิ่มเติม</Text>
          <Text style={styles.arrow}>{'>'}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  seeMoreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  seeMoreText: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  arrow: {
    fontSize: 14,
    color: colors.textSecondary,
  },
});

export default SectionHeader;
