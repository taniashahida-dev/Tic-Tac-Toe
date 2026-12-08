
function Square({ value, onSquareClick, isWinningSquare }) {
  return (
    <button
      className={`square ${value ? value.toLowerCase() : ""} ${
        isWinningSquare ? "winning-square" : ""
      }`}
      onClick={onSquareClick}
      disabled={Boolean(value)}
    >
      {value}
    </button>
  );
}

export default Square;
