import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

// Screens
import { HomeScreen } from '../screens/HomeScreen';
import { HighlightsScreen } from '../screens/HighlightsScreen';
import { ReplayScreen } from '../screens/ReplayScreen';
import { NewsScreen } from '../screens/NewsScreen';
import { ScheduleScreen } from '../screens/ScheduleScreen';
import { Top10DetailScreen } from '../screens/Top10DetailScreen';

// Components
import { BottomTabBar } from '../components/BottomTabBar';

// Types
type TabKey = 'LiveTV' | 'Highlights' | 'Replay' | 'News' | 'Schedule';
type ScreenKey = TabKey | 'Top10Detail' | 'ProgramDetail' | 'Search';

interface NavigationState {
  currentScreen: ScreenKey;
  params?: Record<string, any>;
}

export const AppNavigator: React.FC = () => {
  const [navigationState, setNavigationState] = useState<NavigationState>({
    currentScreen: 'LiveTV',
  });
  const [previousScreen, setPreviousScreen] = useState<ScreenKey>('LiveTV');

  const navigate = (screen: ScreenKey, params?: Record<string, any>) => {
    setPreviousScreen(navigationState.currentScreen);
    setNavigationState({ currentScreen: screen, params });
  };

  const goBack = () => {
    setNavigationState({ currentScreen: previousScreen });
  };

  const navigation = {
    navigate,
    goBack,
  };

  const renderScreen = () => {
    switch (navigationState.currentScreen) {
      case 'LiveTV':
        return <HomeScreen navigation={navigation} />;
      case 'Highlights':
        return <HighlightsScreen navigation={navigation} />;
      case 'Replay':
        return <ReplayScreen navigation={navigation} />;
      case 'News':
        return <NewsScreen navigation={navigation} />;
      case 'Schedule':
        return <ScheduleScreen navigation={navigation} />;
      case 'Top10Detail':
        return <Top10DetailScreen navigation={navigation} />;
      default:
        return <HomeScreen navigation={navigation} />;
    }
  };

  const isTabScreen = [
    'LiveTV',
    'Highlights',
    'Replay',
    'News',
    'Schedule',
  ].includes(navigationState.currentScreen);

  return (
    <View style={styles.container}>
      {renderScreen()}
      {isTabScreen && (
        <BottomTabBar
          activeTab={navigationState.currentScreen}
          onTabPress={tab => navigate(tab as TabKey)}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
});

export default AppNavigator;
