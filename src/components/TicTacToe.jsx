import "./TicTacToe.css";
import useTicTacToe from "../hooks/useTicTacToe.jsx";
import ThemeSwitcher from "./ThemeSwitcher.jsx";
function TicTacToe() {


    const {board, handleCLick, calcWinner, resetGame, getStatusMessage} = useTicTacToe();

    return (
      <div className="game">
        <div className="status">
          {getStatusMessage()}
          <button className="reset" onClick={resetGame}>
            Reset
          </button>
        </div>

        <div className="board">
        {board.map((_, index) => {
              return (
                  <button className="cell"
                          key={index}
                          onClick={() => {handleCLick(index)}}
                          disabled={board[index] !== null}
                  >
                      {board[index]}
                  </button>
              )
          })}
        </div>
          <ThemeSwitcher/>
      </div>
    )
}

export default TicTacToe