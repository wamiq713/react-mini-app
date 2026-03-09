import { Routes, Route, Link } from "react-router-dom";
import './App.css'
import Home from "./Home.jsx";
import Todo from "./pages/Todo.jsx";
import Counter from "./pages/Counter.jsx";

function App() {
  return (
    <>
      <nav style={{ marginBottom: "20px" }}>
        <Link to="/">Home</Link> |{" "}
        <Link to="/counter">Counter</Link> |{" "}
        <Link to="/todo">Todo App</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/counter" element={<Counter />} />
        <Route path="/todo" element={<Todo />} />
      </Routes>
    </>
  );
}

export default App;