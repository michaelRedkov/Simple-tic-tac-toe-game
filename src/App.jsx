import "./components/TicTacToe.css"
import TicTacToe from "./components/TicTacToe.jsx";
import {ThemeProvider} from "./components/ThemeProvider.jsx";
function App() {

  return (
      <ThemeProvider>
        <TicTacToe/>
      </ThemeProvider>
  )
}

export default App