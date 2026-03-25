import React from 'react';
import {
  View,
  TouchableOpacity,
  Image,
  StyleSheet,
  StatusBar,
  Platform,
  Animated,
} from 'react-native';
import { colors } from '../theme/colors';
import { spacing, headerHeight } from '../theme/spacing';
import Ionicons from 'react-native-vector-icons/Ionicons';

interface HeaderProps {
  onMenuPress?: () => void;
  onSearchPress?: () => void;
  showBackButton?: boolean;
  onBackPress?: () => void;
  headerBgColor?: any;
}

export const Header: React.FC<HeaderProps> = ({
  onMenuPress,
  onSearchPress,
  showBackButton = false,
  onBackPress,
  headerBgColor = 'transparent',
}) => {
  return (
    <Animated.View
      style={[styles.container, { backgroundColor: headerBgColor }]}
    >
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      <TouchableOpacity
        style={styles.iconButton}
        onPress={showBackButton ? onBackPress : onMenuPress}
      >
        {showBackButton ? (
          <Ionicons name="chevron-back" size={28} color="#FFFFFF" />
        ) : (
          <Ionicons name="menu-outline" size={32} color="#FFFFFF" />
        )}
      </TouchableOpacity>

      <View style={styles.logoContainer}>
        {showBackButton ? null : (
          <Image
            source={require('../assets/images/workpointlogo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        )}
      </View>

      <TouchableOpacity style={styles.iconButton} onPress={onSearchPress}>
        <Ionicons name="search" size={24} color="#FFFFFF" />
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    height:
      headerHeight +
      (Platform.OS === 'ios' ? 44 : StatusBar.currentHeight || 0),
    paddingTop: Platform.OS === 'ios' ? 44 : StatusBar.currentHeight || 0,
    backgroundColor: colors.background,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
  },
  iconButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconPlaceholder: {
    width: 24,
    height: 18,
    justifyContent: 'space-between',
  },
  menuLine: {
    width: 24,
    height: 2,
    backgroundColor: colors.textPrimary,
    borderRadius: 1,
  },
  searchIcon: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchCircle: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: colors.textPrimary,
    position: 'absolute',
    top: 0,
    left: 0,
  },
  searchHandle: {
    width: 8,
    height: 2,
    backgroundColor: colors.textPrimary,
    position: 'absolute',
    bottom: 2,
    right: 0,
    transform: [{ rotate: '45deg' }],
  },
  logoContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 40,
    height: 40,
    // display: 'none', // Hidden, using placeholder instead
  },
  logoPlaceholder: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 30,
    gap: 2,
  },
  logoBar: {
    width: 6,
    borderRadius: 2,
  },
  backIcon: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backArrow: {
    width: 12,
    height: 12,
    borderLeftWidth: 2,
    borderBottomWidth: 2,
    borderColor: colors.textPrimary,
    transform: [{ rotate: '45deg' }],
  },
});

export default Header;
