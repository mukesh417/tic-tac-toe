import React, { useState } from "react";
import "./TicTacToe.css";
import circle_icon from "../Assets/circle.png";
import cross_icon from "../Assets/cross.png";

const BOARD_SIZE = 9;
const PLAYER_X = "x";
const PLAYER_O = "o";

const TicTacToe = () => {
  const [board, setBoard] = useState(Array(BOARD_SIZE).fill(""));
  const [xTurn, setXTurn] = useState(true);
  const [winner, setWinner] = useState(null);

  // ✅ Sirf result batata hai (pure function)
  const getWinner = (board) => {
    const patterns = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let [a, b, c] of patterns) {
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return board[a];
      }
    }

    // Draw
    if (!board.includes("")) return "draw";

    return null;
  };

  const handleClick = (index) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = xTurn ? PLAYER_X : PLAYER_O;

    setBoard(newBoard);
    setXTurn(!xTurn);

    const result = getWinner(newBoard);
    if (result) setWinner(result);
  };

  const resetGame = () => {
    setBoard(Array(BOARD_SIZE).fill(""));
    setXTurn(true);
    setWinner(null);
  };

  return (
    <div className="container">
      <h1 className="title">
        {winner ? (
          winner === "draw" ? (
            <span>🤝 Match Draw</span>
          ) : (
            <>
              Winner:
              <img
                src={winner === PLAYER_X ? cross_icon : circle_icon}
                alt="winner"
              />
            </>
          )
        ) : (
          <>
            Tic Tac Toe <span>React</span>
          </>
        )}
      </h1>

      {!winner && (
        <p className="turn">
          Turn: {xTurn ? "❌ X" : "⭕ O"}
        </p>
      )}

      <div className="board">
        {board.map((value, index) => (
          <div
            key={index}
            className="boxes"
            role="button"
            tabIndex="0"
            onClick={() => handleClick(index)}
            onKeyDown={(e) => e.key === "Enter" && handleClick(index)}
          >
            {value && (
              <img
                src={value === PLAYER_X ? cross_icon : circle_icon}
                alt={value}
              />
            )}
          </div>
        ))}
      </div>

      <button className="reset" onClick={resetGame}>
        Reset Game
      </button>
    </div>
  );
};

export default TicTacToe;
