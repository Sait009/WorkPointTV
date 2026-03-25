import React from 'react';
import { View, Text, StyleSheet, StatusBar } from 'react-native';
import { colors } from '../theme/colors';
import { Header } from '../components/Header';

interface NewsScreenProps {
  navigation?: any;
}

export const NewsScreen: React.FC<NewsScreenProps> = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />
      <Header
        onMenuPress={() => {}}
        onSearchPress={() => navigation?.navigate('Search')}
      />

      <View style={styles.content}>
        <Text style={styles.newsText}>ข่าวสาร</Text>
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
  newsText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
});

export default NewsScreen;
