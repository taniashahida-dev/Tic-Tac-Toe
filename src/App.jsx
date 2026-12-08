
import { useState } from "react";
import Board from "./components/Board";
import ScoreBoard from "./components/ScoreBoard";
import "./App.css";

const initialBoard = Array(9).fill(null);

const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function calculateWinner(squares) {
  for (const combination of winningCombinations) {
    const [a, b, c] = combination;

    if (
      squares[a] &&
      squares[a] === squares[b] &&
      squares[a] === squares[c]
    ) {
      return {
        winner: squares[a],
        line: combination,
      };
    }
  }

  return null;
}

function App() {
  const [squares, setSquares] = useState(initialBoard);
  const [currentPlayer, setCurrentPlayer] = useState("X");
  const [scores, setScores] = useState({ X: 0, O: 0 });
  const [isDraw, setIsDraw] = useState(false);

  const result = calculateWinner(squares);
  const winner = result?.winner;

  function handlePlay(index) {
    if (squares[index] || winner || isDraw) {
      return;
    }

    const updatedSquares = [...squares];
    updatedSquares[index] = currentPlayer;

    setSquares(updatedSquares);

    const gameResult = calculateWinner(updatedSquares);

    if (gameResult) {
      setScores((previousScores) => ({
        ...previousScores,
        [gameResult.winner]: previousScores[gameResult.winner] + 1,
      }));
      return;
    }

    if (updatedSquares.every((square) => square !== null)) {
      setIsDraw(true);
      return;
    }

    setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
  }

  function restartGame() {
    setSquares(initialBoard);
    setCurrentPlayer("X");
    setIsDraw(false);
  }

  function resetScore() {
    restartGame();
    setScores({ X: 0, O: 0 });
  }

  let status;

  if (winner) {
    status = `Player ${winner} Wins! 🎉`;
  } else if (isDraw) {
    status = "It's a Draw! 🤝";
  } else {
    status = `Player ${currentPlayer}'s Turn`;
  }

  return (
    <main className="game-container">
      <header className="game-header">
        <span className="game-label">TWO PLAYER GAME</span>
        <h1>Tic <span>Tac</span> Toe</h1>
        <p>Think smart. Make your move. Win the game!</p>
      </header>

      <ScoreBoard
        scores={scores}
        currentPlayer={currentPlayer}
        winner={winner}
      />

      <section className="game-panel">
        <div className="game-status">
          <span className={`status-dot ${winner || isDraw ? "finished" : ""}`}></span>
          {status}
        </div>

        <Board
          squares={squares}
          onPlay={handlePlay}
          winningLine={result?.line}
        />

        <div className="game-actions">
          <button className="restart-btn" onClick={restartGame}>
            ↻ Restart Game
          </button>

          <button className="reset-btn" onClick={resetScore}>
            Reset Score
          </button>
        </div>
      </section>

      <footer>
        Made with ❤️ using React
      </footer>
    </main>
  );
}

export default App;
