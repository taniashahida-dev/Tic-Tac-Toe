
import Square from "./Square";

function Board({ squares, onPlay, winningLine }) {
  return (
    <div className="board">
      {squares.map((square, index) => (
        <Square
          key={index}
          value={square}
          onSquareClick={() => onPlay(index)}
          isWinningSquare={winningLine?.includes(index)}
        />
      ))}
    </div>
  );
}

export default Board;
