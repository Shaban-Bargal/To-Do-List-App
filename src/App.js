import "./App.css";
import TodoList from "./components/TodoList";
import { createTheme, ThemeProvider } from "@mui/material";
import { TodosContext } from "./Context/todosContext";
import { useState } from "react";


const theme = createTheme({
  typography: {
    fontFamily: "MyFont"
  },

  palette: {
    primary: {
      main: "#dd2c00"
    }
  }
});


function App() {

  const [todos, setTodos] = useState([]);


  return (
    <ThemeProvider theme={theme}>

      <div className="App" style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", background: "#191b1f" }}>
        <TodosContext.Provider value={{todos: todos , setTodos: setTodos}}>
          <TodoList />
        </TodosContext.Provider>
      </div>

    </ThemeProvider>
  );
}

export default App;   
