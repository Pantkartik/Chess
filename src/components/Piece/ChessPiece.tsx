import React from 'react';
import { Svg, Path, G } from 'react-native-svg';
import { colors } from '../../utils/colors';

export type PieceType = 'p' | 'n' | 'b' | 'r' | 'q' | 'k';
export type PieceColor = 'w' | 'b';

interface PieceProps {
  type: PieceType;
  color: PieceColor;
  size: number;
}

const ChessPiece: React.FC<PieceProps> = ({ type, color, size }) => {
  const pieceColor = color === 'w' ? '#FFFFFF' : '#000000';
  const strokeColor = color === 'w' ? '#000000' : '#FFFFFF';
  const strokeWidth = 1.5;

  const renderPiece = () => {
    switch (type) {
      case 'p':
        return (
          <G transform={`scale(${size / 45})`}>
            <Path
              d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z"
              fill={pieceColor}
              stroke={strokeColor}
              strokeWidth={strokeWidth}
            />
          </G>
        );
      case 'n':
        return (
          <G transform={`scale(${size / 45})`}>
            <Path
              d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"
              fill={pieceColor}
              stroke={strokeColor}
              strokeWidth={strokeWidth}
            />
            <Path
              d="M24 18c.32 1.2 1 3.5-2.14 4.74"
              fill="none"
              stroke={strokeColor}
              strokeWidth={strokeWidth}
            />
            <Path
              d="M9.5 25.5A.5.5 0 1 1 9 25.5a.5.5 0 1 1 .5 0"
              fill={strokeColor}
            />
            <Path
              d="M15 15.5c4.5 2 5 2 10 0 0 0-2.5-2.5-2.5-4 0 0-5 2.5-7.5 4"
              fill={pieceColor}
              stroke={strokeColor}
              strokeWidth={strokeWidth}
            />
            <Path
              d="M24 18c-3 1-5 5-5 5s2 1 3 1 2-1 2-1"
              fill={pieceColor}
              stroke={strokeColor}
              strokeWidth={strokeWidth}
            />
          </G>
        );
      case 'b':
        return (
          <G transform={`scale(${size / 45})`}>
            <G fill={pieceColor} stroke={strokeColor} strokeWidth={strokeWidth}>
              <Path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 0 5-22.5 5 0 0 0-5 0-5z" />
              <Path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z" />
              <Path d="M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z" />
            </G>
            <Path d="M17.5 26h10M15 30h15" fill="none" stroke={strokeColor} strokeWidth={strokeWidth} />
          </G>
        );
      case 'r':
        return (
          <G transform={`scale(${size / 45})`}>
            <G fill={pieceColor} stroke={strokeColor} strokeWidth={strokeWidth}>
              <Path d="M9 39h27v-3H9v3zM12 36v-4h21v4H12zM11 14V9h4v2h5V9h5v2h5V9h4v5" />
              <Path d="M34 14l-3 3H14l-3-3" />
              <Path d="M31 17v12.5H14V17" />
              <Path d="M31 29.5l1.5 2.5h-20l1.5-2.5" />
              <Path d="M11 14h23" fill="none" stroke={strokeColor} strokeLinejoin="round" />
            </G>
          </G>
        );
      case 'q':
        return (
          <G transform={`scale(${size / 45})`}>
            <G fill={pieceColor} stroke={strokeColor} strokeWidth={strokeWidth}>
              <Path d="M8 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM24.5 7.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM41 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM11.5 30a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM37.5 30a2 2 0 1 1-4 0 2 2 0 1 1 4 0z" />
              <Path d="M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-13.5V25l-7-11 2 12z" />
              <Path d="M9 26c0 2 1.5 2 2.5 4 2.5 1 1 1 1 1h20s-1.5 0 1-1c1-2 2.5-2 2.5-4 0 0-4.5-1.5-13.5-1.5S9 26 9 26z" />
              <Path d="M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0" fill="none" />
              <Path d="M9 39h27v-3H9v3z" />
            </G>
          </G>
        );
      case 'k':
        return (
          <G transform={`scale(${size / 45})`}>
            <G fill={pieceColor} stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
              <Path d="M22.5 11.63V6M20 8h5" fill="none" />
              <Path d="M22.5 25s4.5-7.5 4.5-12.5c0-2.5-2-4.5-4.5-4.5s-4.5 2-4.5 4.5c0 5 4.5 12.5 4.5 12.5z" />
              <Path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-1-1-4-1-4s-3.5 1.5-3.5 6c-1.5-2.5-5.5-5.5-11.5-5.5s-10 3-11.5 5.5c0-4.5-3.5-6-3.5-6s3 3-1 4c-3 6 6 10.5 6 10.5v7z" />
              <Path d="M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0" fill="none" />
            </G>
          </G>
        );
      default:
        return null;
    }
  };

  return (
    <Svg width={size} height={size} viewBox="0 0 45 45">
      {renderPiece()}
    </Svg>
  );
};

export default ChessPiece;
