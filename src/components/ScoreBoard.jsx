
function ScoreBoard({ scores, currentPlayer, winner }) {
  return (
    <div className="scoreboard">
      <div className={`score-card ${currentPlayer === "X" && !winner ? "active" : ""}`}>
        <span className="player-symbol x">X</span>
        <p>Player X</p>
        <h2>{scores.X}</h2>
      </div>

      <div className={`score-card ${currentPlayer === "O" && !winner ? "active" : ""}`}>
        <span className="player-symbol o">O</span>
        <p>Player O</p>
        <h2>{scores.O}</h2>
      </div>
    </div>
  );
}

export default ScoreBoard;
