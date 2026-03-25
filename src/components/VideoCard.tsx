import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { spacing, borderRadius } from '../theme/spacing';
import { VideoContent } from '../types';

interface VideoCardProps {
  video: VideoContent;
  onPress?: () => void;
  width?: number;
  height?: number;
}

const PlayButton = () => (
  <View style={styles.playButton}>
    <View style={styles.playIcon} />
  </View>
);

export const VideoCard: React.FC<VideoCardProps> = ({
  video,
  onPress,
  width = 180,
  height = 105,
}) => {
  return (
    <TouchableOpacity
      style={[styles.container, { width }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      {/* Thumbnail */}
      <View style={[styles.imageContainer, { height }]}>
        <Image
          source={{ uri: video.thumbnail }}
          style={styles.image}
          resizeMode="cover"
        />

        {video.hasPlayButton && (
          <View style={styles.playButtonContainer}>
            <PlayButton />
          </View>
        )}

        {/* Channel badge มุมบนขวา */}
        {video.category && (
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{video.category}</Text>
          </View>
        )}
      </View>

      {/* Title ด้านล่าง */}
      {video.title && (
        <Text style={styles.title} numberOfLines={2}>
          {video.title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginRight: spacing.md,
  },
  imageContainer: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  playButtonContainer: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(0, 200, 83, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: colors.textPrimary,
  },
  playIcon: {
    width: 0,
    height: 0,
    borderLeftWidth: 15,
    borderTopWidth: 10,
    borderBottomWidth: 10,
    borderLeftColor: colors.textPrimary,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    marginLeft: 4,
  },
  categoryBadge: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    backgroundColor: colors.liveBackground,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  categoryText: {
    color: colors.textPrimary,
    fontSize: 10,
    fontWeight: 'bold',
  },
  title: {
    marginTop: spacing.xs,
    fontSize: 12,
    color: colors.textPrimary,
    lineHeight: 16,
  },
});

export default VideoCard;
