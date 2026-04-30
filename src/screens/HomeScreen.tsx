import React from 'react';
import { View, StyleSheet, Text, SafeAreaView, TouchableOpacity, Image, Dimensions } from 'react-native';
import { Play, Trophy, GraduationCap, Settings as SettingsIcon } from 'lucide-react-native';
import { colors } from '../utils/colors';

const { width } = Dimensions.get('window');

interface MenuButtonProps {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  onPress: () => void;
  primary?: boolean;
}

const MenuButton: React.FC<MenuButtonProps> = ({ title, subtitle, icon, onPress, primary }) => (
  <TouchableOpacity 
    style={[styles.menuButton, primary && styles.primaryMenuButton]} 
    onPress={onPress}
    activeOpacity={0.8}
  >
    <View style={styles.menuIconContainer}>
      {icon}
    </View>
    <View style={styles.menuTextContainer}>
      <Text style={[styles.menuTitle, primary && styles.primaryMenuTitle]}>{title}</Text>
      <Text style={[styles.menuSubtitle, primary && styles.primaryMenuSubtitle]}>{subtitle}</Text>
    </View>
  </TouchableOpacity>
);

const HomeScreen: React.FC<{ 
  onStartGame: (difficulty: number) => void; 
  onOpenSettings: () => void;
  onOpenLearn: () => void;
  onOpenPuzzles: () => void;
}> = ({ onStartGame, onOpenSettings, onOpenLearn, onOpenPuzzles }) => {
  const [difficulty, setDifficulty] = React.useState(1);

  const difficulties = [
    { label: 'Easy', level: 1, color: '#4caf50' },
    { label: 'Medium', level: 5, color: '#ff9800' },
    { label: 'Hard', level: 10, color: '#f44336' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Good evening,</Text>
          <Text style={styles.userName}>Grandmaster</Text>
        </View>
        <TouchableOpacity style={styles.settingsButton} onPress={onOpenSettings}>
          <SettingsIcon size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      <View style={styles.heroSection}>
        <View style={styles.heroContent}>
          <Text style={styles.heroTitle}>Master the Game</Text>
          <Text style={styles.heroSubtitle}>Train with AI and improve your strategy every day.</Text>
        </View>
      </View>

      <View style={styles.difficultySection}>
        <Text style={styles.sectionTitle}>Select Difficulty</Text>
        <View style={styles.difficultyContainer}>
          {difficulties.map((d) => (
            <TouchableOpacity
              key={d.level}
              style={[
                styles.difficultyTab,
                difficulty === d.level && { backgroundColor: d.color, borderColor: d.color }
              ]}
              onPress={() => setDifficulty(d.level)}
            >
              <Text style={[styles.difficultyLabel, difficulty === d.level && { color: '#fff' }]}>
                {d.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.menuSection}>
        <MenuButton 
          title="Play vs AI" 
          subtitle={`Challenge Level ${difficulty}`} 
          icon={<Play size={28} color="#fff" />} 
          onPress={() => onStartGame(difficulty)}
          primary
        />
        
        <MenuButton 
          title="Puzzles" 
          subtitle="Solve 2500+ tactical positions" 
          icon={<Trophy size={28} color={colors.primary} />} 
          onPress={onOpenPuzzles}
        />

        <MenuButton 
          title="Learn" 
          subtitle="Interactive lessons for all levels" 
          icon={<GraduationCap size={28} color={colors.primary} />} 
          onPress={onOpenLearn}
        />
      </View>

      <View style={styles.statsSection}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>1,450</Text>
          <Text style={styles.statLabel}>Rating</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>124</Text>
          <Text style={styles.statLabel}>Wins</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>12</Text>
          <Text style={styles.statLabel}>Day Streak</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30,
  },
  greeting: {
    color: colors.textSecondary,
    fontSize: 16,
  },
  userName: {
    color: colors.text,
    fontSize: 24,
    fontWeight: 'bold',
  },
  settingsButton: {
    padding: 10,
    borderRadius: 12,
    backgroundColor: colors.surface,
  },
  heroSection: {
    height: 180,
    backgroundColor: colors.primary,
    borderRadius: 24,
    marginBottom: 30,
    padding: 24,
    justifyContent: 'center',
  },
  heroContent: {
    maxWidth: '70%',
  },
  heroTitle: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  heroSubtitle: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
    lineHeight: 20,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  difficultySection: {
    marginBottom: 24,
  },
  difficultyContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  difficultyTab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 12,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  difficultyLabel: {
    color: colors.textSecondary,
    fontSize: 14,
    fontWeight: '600',
  },
  menuSection: {
    gap: 16,
  },
  menuButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 20,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  primaryMenuButton: {
    backgroundColor: colors.primary,
    borderWidth: 0,
    elevation: 4,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  menuIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  menuTextContainer: {
    flex: 1,
  },
  menuTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  primaryMenuTitle: {
    color: '#fff',
  },
  menuSubtitle: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  primaryMenuSubtitle: {
    color: 'rgba(255, 255, 255, 0.8)',
  },
  statsSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 40,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    padding: 16,
    backgroundColor: colors.surface,
    borderRadius: 20,
    marginHorizontal: 4,
  },
  statValue: {
    color: colors.text,
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    color: colors.textSecondary,
    fontSize: 12,
  },
});

export default HomeScreen;
