import React from 'react';
import { View, Text, StyleSheet, StatusBar } from 'react-native';
import { colors } from '../theme/colors';
import { Header } from '../components/Header';

interface ReplayScreenProps {
  navigation?: any;
}

export const ReplayScreen: React.FC<ReplayScreenProps> = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />
      <Header
        onMenuPress={() => {}}
        onSearchPress={() => navigation?.navigate('Search')}
      />

      <View style={styles.content}>
        <Text style={styles.replayText}>รายการย้อนหลัง</Text>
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
  replayText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
});

export default ReplayScreen;
