import React, { useState } from "react";
import "./TicTacToe.css";
import circle_icon from "../Assets/circle.png";
import cross_icon from "../Assets/cross.png";

const TicTacToe = () => {
  const [board, setBoard] = useState(Array(9).fill("")); // 9 boxes ka array   ["", "", "", "", "", "", "", "", ""]
  const [xTurn, setXTurn] = useState(true); // track kiski turn hai
  const [winner, setWinner] = useState(null); // winner store karne ke liye

  const checkWinner = (newBoard) => {
    const winPatterns = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],  // Rows
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],  // Columns
      [0, 4, 8],
      [2, 4, 6],    // Diagonals
    ];

    for (let pattern of winPatterns) {
      const [a, b, c] = pattern;
      if (
        newBoard[a] &&
        newBoard[a] === newBoard[b] &&
        newBoard[a] === newBoard[c]
      ) {
        setWinner(newBoard[a]);  // Winner mil gaya (x ya o)
        return;
      }
    }
  };

  const handleClick = (index) => {
    if (board[index] !== "" || winner) return; // agar already filled hai ya winner mil gaya

    const newBoard = [...board];
    newBoard[index] = xTurn ? "x" : "o";
    setBoard(newBoard);
    setXTurn(!xTurn);
    checkWinner(newBoard);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(""));
    setXTurn(true);
    setWinner(null);
  };

  return (
    <div className="container">
      <h1 className="title">
        {winner ? (
          <>
             Congratulation:{" "}
            <img src={winner === "x" ? cross_icon : circle_icon} alt="winner" />
          </>
        ) : (
          <>
            Tic Tac Toe Game In <span>React</span>
          </>
        )}
      </h1>

      <div className="board">
        {board.map((value, index) => (
          <div
            key={index}
            className="boxes"
            onClick={() => handleClick(index)}
          >
            {value && (
              <img
                src={value === "x" ? cross_icon : circle_icon}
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
