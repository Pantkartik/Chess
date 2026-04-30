import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { View, StyleSheet, Text, SafeAreaView, TouchableOpacity, Alert } from 'react-native';
import { RotateCcw, ChevronLeft, Settings, Undo2, Play } from 'lucide-react-native';
import Board from '../components/ChessBoard/Board';
import ChessLogic from '../engine/chessLogic';
import { colors } from '../utils/colors';
import soundManager from '../utils/soundManager';

import { Engine, EngineView } from '../engine/stockfish';

const GameScreen: React.FC<{ difficulty: number; onBack: () => void; onOpenSettings?: () => void }> = ({ difficulty, onBack, onOpenSettings }) => {
  const [game, setGame] = useState(new ChessLogic());
  const [fen, setFen] = useState(game.getFen());
  const [lastMove, setLastMove] = useState<{ from: string; to: string } | null>(null);
  const [checkSquare, setCheckSquare] = useState<string | null>(null);
  const [status, setStatus] = useState<string>('White to move');
  const [isAiThinking, setIsAiThinking] = useState(false);
  const [validMoves, setValidMoves] = useState<string[]>([]);

  const engine = useMemo(() => new Engine((bestMove) => {
    // bestMove is usually in format 'e2e4'
    const from = bestMove.slice(0, 2);
    const to = bestMove.slice(2, 4);
    onMove(from, to);
    setIsAiThinking(false);
  }, () => {
    console.log('Engine ready');
  }), []);

  const updateGameState = useCallback(() => {
    const currentFen = game.getFen();
    setFen(currentFen);
    setValidMoves([]);
    
    if (game.isGameOver()) {
      if (game.isCheckmate()) {
        setStatus(`Checkmate! ${game.getTurn() === 'w' ? 'Black' : 'White'} wins`);
        soundManager.playSound('checkmate');
      } else if (game.isDraw()) {
        setStatus('Draw!');
      }
      return;
    }

    const turn = game.getTurn();
    if (game.isCheck()) {
      setStatus(`${turn === 'w' ? 'White' : 'Black'} is in check`);
      soundManager.playSound('check');
    } else {
      setStatus(`${turn === 'w' ? 'White' : 'Black'} to move`);
    }

    // AI Turn (Black is AI for now)
    if (turn === 'b' && !isAiThinking) {
      setIsAiThinking(true);
      setTimeout(() => {
        engine.sendCommand(`position fen ${currentFen}`);
        engine.sendCommand(`go depth ${difficulty}`);
      }, 500);
    }
  }, [game, engine, isAiThinking, difficulty]);

  const onSelectSquare = useCallback((square: string) => {
    const moves = game.getMoves(square);
    setValidMoves(moves.map((m: any) => m.to));
  }, [game]);

  const onMove = useCallback((from: string, to: string) => {
    const move = game.makeMove({ from, to, promotion: 'q' });
    
    if (move) {
      setLastMove({ from, to });
      if (move.captured) {
        soundManager.playSound('capture');
      } else {
        soundManager.playSound('move');
      }
      // Use setTimeout to ensure state is updated before next turn logic
      setTimeout(updateGameState, 0);
    }
  }, [game, updateGameState]);

  const undoMove = () => {
    game.undo(); // Undo AI move
    game.undo(); // Undo User move
    setLastMove(null);
    updateGameState();
  };

  const restartGame = () => {
    Alert.alert(
      'Restart Game',
      'Are you sure you want to restart the game?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Restart', 
          onPress: () => {
            game.reset();
            setLastMove(null);
            setIsAiThinking(false);
            updateGameState();
          }
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <EngineView engine={engine} />
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconButton} onPress={onBack}>
          <ChevronLeft size={24} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.statusContainer}>
          <Text style={styles.statusText}>{status}</Text>
        </View>
        <TouchableOpacity style={styles.iconButton} onPress={onOpenSettings}>
          <Settings size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      <View style={styles.boardContainer}>
        <Board 
          fen={fen} 
          onMove={onMove} 
          lastMove={lastMove}
          checkSquare={checkSquare}
          validMoves={validMoves}
          onSelectSquare={onSelectSquare}
        />
        {isAiThinking && (
          <View style={styles.thinkingIndicator}>
            <Text style={styles.thinkingText}>AI is thinking...</Text>
          </View>
        )}
      </View>

      <View style={styles.controls}>
        <TouchableOpacity style={styles.controlButton} onPress={undoMove}>
          <Undo2 size={24} color={colors.text} />
          <Text style={styles.controlText}>Undo</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={[styles.controlButton, styles.primaryButton]} onPress={restartGame}>
          <RotateCcw size={24} color={colors.text} />
          <Text style={styles.controlText}>Restart</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.controlButton}>
          <Play size={24} color={colors.text} />
          <Text style={styles.controlText}>Analyze</Text>
        </TouchableOpacity>
      </View>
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
  iconButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: colors.surface,
  },
  statusContainer: {
    flex: 1,
    alignItems: 'center',
  },
  statusText: {
    color: colors.text,
    fontSize: 18,
    fontWeight: 'bold',
  },
  boardContainer: {
    flex: 1,
    justifyContent: 'center',
    position: 'relative',
  },
  thinkingIndicator: {
    position: 'absolute',
    bottom: -40,
    alignSelf: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  thinkingText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: 'bold',
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingBottom: 40,
    paddingHorizontal: 16,
  },
  controlButton: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 12,
    backgroundColor: colors.surface,
    minWidth: 80,
  },
  primaryButton: {
    backgroundColor: colors.primary,
  },
  controlText: {
    color: colors.text,
    fontSize: 12,
    marginTop: 4,
    fontWeight: '600',
  },
});

export default GameScreen;
