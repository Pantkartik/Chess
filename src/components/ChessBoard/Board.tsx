import React, { useState, useCallback, useMemo } from 'react';
import { View, StyleSheet, Dimensions, TouchableOpacity, Text } from 'react-native';
import ChessPiece, { PieceType, PieceColor } from '../Piece/ChessPiece';
import { colors } from '../../utils/colors';

const { width } = Dimensions.get('window');
const BOARD_SIZE = width - 32;
const SQUARE_SIZE = BOARD_SIZE / 8;

interface BoardProps {
  fen: string;
  onMove: (from: string, to: string) => void;
  lastMove?: { from: string; to: string } | null;
  checkSquare?: string | null;
  validMoves?: string[];
  onSelectSquare?: (square: string) => void;
}

const Board: React.FC<BoardProps> = ({ fen, onMove, lastMove, checkSquare, validMoves = [], onSelectSquare }) => {
  const [selectedSquare, setSelectedSquare] = useState<string | null>(null);

  // Logic to parse FEN to a 2D array
  const parseFen = (fenString: string) => {
    const rows = fenString.split(' ')[0].split('/');
    const result: any[][] = [];
    
    rows.forEach((row) => {
      const boardRow: any[] = [];
      for (let i = 0; i < row.length; i++) {
        const char = row[i];
        if (isNaN(parseInt(char))) {
          boardRow.push({
            type: char.toLowerCase() as PieceType,
            color: char === char.toUpperCase() ? 'w' : 'b',
          });
        } else {
          for (let j = 0; j < parseInt(char); j++) {
            boardRow.push(null);
          }
        }
      }
      result.push(boardRow);
    });
    return result;
  };

  const boardData = useMemo(() => parseFen(fen), [fen]);

  // Helper to convert index to chess notation
  const getSquareName = (row: number, col: number) => {
    const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
    return `${files[col]}${8 - row}`;
  };

  const handleSquarePress = (square: string) => {
    if (selectedSquare === square) {
      setSelectedSquare(null);
    } else if (selectedSquare && validMoves.includes(square)) {
      onMove(selectedSquare, square);
      setSelectedSquare(null);
    } else {
      setSelectedSquare(square);
      if (onSelectSquare) onSelectSquare(square);
    }
  };

  const renderSquare = (row: number, col: number) => {
    const square = getSquareName(row, col);
    const isDark = (row + col) % 2 === 1;
    const isSelected = selectedSquare === square;
    const isLastMove = lastMove && (lastMove.from === square || lastMove.to === square);
    const isCheck = checkSquare === square;
    const isValidMove = validMoves.includes(square);
    const piece = boardData[row][col];

    return (
      <TouchableOpacity
        key={square}
        activeOpacity={0.8}
        onPress={() => handleSquarePress(square)}
        style={[
          styles.square,
          { backgroundColor: isDark ? colors.board.dark : colors.board.light },
          isLastMove && { backgroundColor: colors.board.lastMove },
          isSelected && { backgroundColor: 'rgba(255, 255, 0, 0.5)' },
          isCheck && { backgroundColor: colors.board.check },
        ]}
      >
        {piece && (
          <ChessPiece
            type={piece.type}
            color={piece.color}
            size={SQUARE_SIZE * 0.85}
          />
        )}
        
        {isValidMove && !piece && (
          <View style={styles.validMoveDot} />
        )}
        
        {isValidMove && piece && (
          <View style={styles.validMoveCircle} />
        )}

        {col === 0 && (
          <Text style={[styles.coordinate, styles.rowCoordinate, { color: isDark ? colors.board.light : colors.board.dark }]}>
            {8 - row}
          </Text>
        )}
        {row === 7 && (
          <Text style={[styles.coordinate, styles.colCoordinate, { color: isDark ? colors.board.light : colors.board.dark }]}>
            {String.fromCharCode(97 + col)}
          </Text>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.board}>
        {Array(8).fill(0).map((_, row) => (
          <View key={row} style={styles.row}>
            {Array(8).fill(0).map((_, col) => renderSquare(row, col))}
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  board: {
    width: BOARD_SIZE,
    height: BOARD_SIZE,
    borderRadius: 4,
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  row: {
    flexDirection: 'row',
    flex: 1,
  },
  square: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  validMoveDot: {
    width: SQUARE_SIZE * 0.3,
    height: SQUARE_SIZE * 0.3,
    borderRadius: SQUARE_SIZE * 0.15,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
  },
  validMoveCircle: {
    width: SQUARE_SIZE * 0.8,
    height: SQUARE_SIZE * 0.8,
    borderRadius: SQUARE_SIZE * 0.4,
    borderWidth: 4,
    borderColor: 'rgba(0, 0, 0, 0.1)',
    position: 'absolute',
  },
  coordinate: {
    position: 'absolute',
    fontSize: 10,
    fontWeight: 'bold',
  },
  rowCoordinate: {
    top: 2,
    left: 2,
  },
  colCoordinate: {
    bottom: 2,
    right: 2,
  },
});

export default Board;
