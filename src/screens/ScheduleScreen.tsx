import React from 'react';
import { View, Text, StyleSheet, StatusBar } from 'react-native';
import { colors } from '../theme/colors';
import { Header } from '../components/Header';

interface ScheduleScreenProps {
  navigation?: any;
}

export const ScheduleScreen: React.FC<ScheduleScreenProps> = ({
  navigation,
}) => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />
      <Header
        onMenuPress={() => {}}
        onSearchPress={() => navigation?.navigate('Search')}
      />

      <View style={styles.content}>
        <Text style={styles.scheduleText}>ผังรายการ</Text>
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
    justifyContent: 'center',
    alignItems: 'center',
  },
  scheduleText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
});

export default ScheduleScreen;
