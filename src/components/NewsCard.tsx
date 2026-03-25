import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { spacing, borderRadius } from '../theme/spacing';
import { NewsItem } from '../types';

interface NewsCardProps {
  news: NewsItem;
  onPress?: () => void;
}

export const NewsCard: React.FC<NewsCardProps> = ({ news, onPress }) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.8}
    >
      {/* Thumbnail — landscape ratio 16:9 เหมือนรูป */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: news.thumbnail }}
          style={styles.image}
          resizeMode="cover"
        />
      </View>

      {/* Title ด้านล่าง */}
      <View style={styles.textContainer}>
        <Text style={styles.title} numberOfLines={2}>
          {news.title}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 160,
    marginRight: spacing.md,
  },
  imageContainer: {
    width: 160,
    height: 90, // landscape 16:9 ratio
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  textContainer: {
    marginTop: spacing.xs,
    paddingHorizontal: 2,
  },
  title: {
    fontSize: 12,
    color: colors.textPrimary,
    lineHeight: 17,
  },
});

export default NewsCard;
