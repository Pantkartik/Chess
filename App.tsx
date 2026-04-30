import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import HomeScreen from './src/screens/HomeScreen';
import GameScreen from './src/screens/GameScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import LearnScreen from './src/screens/LearnScreen';
import PuzzlesScreen from './src/screens/PuzzlesScreen';
import { colors } from './src/utils/colors';

type Screen = 'HOME' | 'GAME' | 'SETTINGS' | 'LEARN' | 'PUZZLES';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('HOME');
  const [difficulty, setDifficulty] = useState(1);

  const navigateToGame = (level: number) => {
    setDifficulty(level);
    setCurrentScreen('GAME');
  };
  const navigateToHome = () => setCurrentScreen('HOME');
  const navigateToSettings = () => setCurrentScreen('SETTINGS');
  const navigateToLearn = () => setCurrentScreen('LEARN');
  const navigateToPuzzles = () => setCurrentScreen('PUZZLES');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'HOME':
        return <HomeScreen 
          onStartGame={navigateToGame} 
          onOpenSettings={navigateToSettings} 
          onOpenLearn={navigateToLearn} 
          onOpenPuzzles={navigateToPuzzles}
        />;
      case 'GAME':
        return <GameScreen difficulty={difficulty} onBack={navigateToHome} onOpenSettings={navigateToSettings} />;
      case 'SETTINGS':
        return <SettingsScreen onBack={navigateToHome} />;
      case 'LEARN':
        return <LearnScreen onBack={navigateToHome} />;
      case 'PUZZLES':
        return <PuzzlesScreen onBack={navigateToHome} />;
      default:
        return <HomeScreen 
          onStartGame={navigateToGame} 
          onOpenSettings={navigateToSettings} 
          onOpenLearn={navigateToLearn} 
          onOpenPuzzles={navigateToPuzzles}
        />;
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      {renderScreen()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
