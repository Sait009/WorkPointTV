import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { spacing, tabBarHeight } from '../theme/spacing';

// ✅ ใช้ vector icons
import Ionicons from 'react-native-vector-icons/Ionicons';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

interface TabItem {
  key: string;
  label: string;
}

interface BottomTabBarProps {
  activeTab: string;
  onTabPress: (tabKey: string) => void;
}

const tabs: TabItem[] = [
  { key: 'LiveTV', label: 'ดูทีวีสด' },
  { key: 'Highlights', label: 'ไฮไลท์' },
  { key: 'Replay', label: 'รายการย้อนหลัง' },
  { key: 'News', label: 'ข่าวสาร' },
  { key: 'Schedule', label: 'ผังรายการ' },
];

export const BottomTabBar: React.FC<BottomTabBarProps> = ({
  activeTab,
  onTabPress,
}) => {
  const renderIcon = (key: string, isActive: boolean) => {
    const color = isActive ? colors.tabActive : colors.tabInactive;
    const size = 24;

    switch (key) {
      case 'LiveTV':
        return <MaterialIcons name="airplay" size={size} color={color} />;

      case 'Highlights':
        return (
          <SimpleLineIcons name="social-youtube" size={size} color={color} />
        );

      case 'Replay':
        return (
          <Ionicons name="phone-portrait-outline" size={size} color={color} />
        );

      case 'News':
        return <Text style={[styles.todayText, { color: color }]}>today</Text>;

      case 'Schedule':
        return <FontAwesome name="calendar" size={size} color={color} />;

      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      {tabs.map(tab => {
        const isActive = activeTab === tab.key;

        return (
          <TouchableOpacity
            key={tab.key}
            style={styles.tabItem}
            onPress={() => onTabPress(tab.key)}
            activeOpacity={0.7}
          >
            {renderIcon(tab.key, isActive)}

            <Text
              style={[
                styles.tabLabel,
                { color: isActive ? colors.tabActive : colors.tabInactive },
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: tabBarHeight,
    backgroundColor: colors.background,
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingBottom: spacing.xs,
  },

  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: spacing.sm,
  },

  tabLabel: {
    fontSize: 10,
    marginTop: spacing.xs,
  },

  // 👉 ทำ today ให้เหมือนในภาพ
  todayText: {
    fontSize: 14,
    fontStyle: 'italic',
    fontWeight: '700',
  },
});

export default BottomTabBar;
