import { Chess, Move } from 'chess.js';

export type PieceSymbol = 'p' | 'n' | 'b' | 'r' | 'q' | 'k';
export type Color = 'w' | 'b';

export interface SquareInfo {
  square: string;
  type: PieceSymbol;
  color: Color;
}

class ChessLogic {
  private game: Chess;

  constructor(fen?: string) {
    this.game = new Chess(fen);
  }

  getBoard() {
    return this.game.board();
  }

  getFen() {
    return this.game.fen();
  }

  getTurn() {
    return this.game.turn();
  }

  getMoves(square?: string) {
    // @ts-ignore - chess.js types might be slightly different depending on version
    return this.game.moves({ square, verbose: true });
  }

  makeMove(move: string | { from: string; to: string; promotion?: string }) {
    try {
      const result = this.game.move(move);
      return result;
    } catch (e) {
      return null;
    }
  }

  undo() {
    return this.game.undo();
  }

  reset() {
    this.game.reset();
  }

  isGameOver() {
    return this.game.isGameOver();
  }

  isCheck() {
    return this.game.isCheck();
  }

  isCheckmate() {
    return this.game.isCheckmate();
  }

  isDraw() {
    return this.game.isDraw();
  }

  getHistory() {
    return this.game.history();
  }
}

export default ChessLogic;
