import React from 'react';
import { View, StyleSheet, Text, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { ChevronLeft, Info, BookOpen } from 'lucide-react-native';
import { colors } from '../utils/colors';
import ChessPiece from '../components/Piece/ChessPiece';

interface LearnScreenProps {
  onBack: () => void;
}

const PieceInfo: React.FC<{ type: any; name: string; description: string }> = ({ type, name, description }) => (
  <View style={styles.pieceCard}>
    <View style={styles.pieceHeader}>
      <View style={styles.pieceIcon}>
        <ChessPiece type={type} color="w" size={40} />
      </View>
      <Text style={styles.pieceName}>{name}</Text>
    </View>
    <Text style={styles.pieceDescription}>{description}</Text>
  </View>
);

const LearnScreen: React.FC<LearnScreenProps> = ({ onBack }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconButton} onPress={onBack}>
          <ChevronLeft size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Learn Chess</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.heroSection}>
          <BookOpen size={48} color={colors.primary} />
          <Text style={styles.heroTitle}>Chess Basics</Text>
          <Text style={styles.heroSubtitle}>Understand how each piece moves and master the board.</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>The Pieces</Text>
          
          <PieceInfo 
            type="p" 
            name="Pawn" 
            description="Moves forward one square. Captures diagonally. On its first move, it can move forward two squares." 
          />
          
          <PieceInfo 
            type="n" 
            name="Knight" 
            description="Moves in an 'L' shape: two squares in one direction and then one square perpendicular. It's the only piece that can jump over others." 
          />
          
          <PieceInfo 
            type="b" 
            name="Bishop" 
            description="Moves any number of squares diagonally. Each bishop starts on a light or dark square and stays on that color." 
          />
          
          <PieceInfo 
            type="r" 
            name="Rook" 
            description="Moves any number of squares horizontally or vertically. Powerful in the endgame!" 
          />
          
          <PieceInfo 
            type="q" 
            name="Queen" 
            description="The most powerful piece. Moves any number of squares in any direction: horizontal, vertical, or diagonal." 
          />
          
          <PieceInfo 
            type="k" 
            name="King" 
            description="Moves one square in any direction. The most important piece—if you lose your king, the game is over." 
          />
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: 'bold',
  },
  iconButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: colors.surface,
  },
  content: {
    flex: 1,
  },
  heroSection: {
    alignItems: 'center',
    padding: 32,
    backgroundColor: colors.surface,
    margin: 16,
    borderRadius: 24,
  },
  heroTitle: {
    color: colors.text,
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
  },
  heroSubtitle: {
    color: colors.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  section: {
    paddingHorizontal: 16,
  },
  sectionTitle: {
    color: colors.primary,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    marginLeft: 4,
  },
  pieceCard: {
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  pieceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  pieceIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  pieceName: {
    color: colors.text,
    fontSize: 18,
    fontWeight: 'bold',
  },
  pieceDescription: {
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 20,
  },
});

export default LearnScreen;
