import React from 'react';
import { View, Text, StyleSheet, StatusBar } from 'react-native';
import { colors } from '../theme/colors';
import { Header } from '../components/Header';

interface HighlightsScreenProps {
  navigation?: any;
}

export const HighlightsScreen = ({ navigation }: HighlightsScreenProps) => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />
      <Header
        onMenuPress={() => {}}
        onSearchPress={() => navigation?.navigate('Search')}
      />

      {/* แสดงข้อความ "ไฮไลท์" ตรงกลาง */}
      <View style={styles.content}>
        <Text style={styles.highlightText}>ไฮไลท์</Text>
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
  highlightText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
});

export default HighlightsScreen;
