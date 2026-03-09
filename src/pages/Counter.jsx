import React, { useState } from "react";
import { Link } from "react-router-dom";

function Counter() {
  const [count, setCount] = useState(0);

  const getColor = () => {
    if (count > 0) return "green";
    if (count < 0) return "red";
    return "gray";
  };

  const greenBtn = {
    backgroundColor: "green",
    color: "white",
    margin: "5px",
    width: "50px"
  };

  const redBtn = {
    backgroundColor: "red",
    color: "white",
    margin: "5px",
    width: "50px"
  };

  return (
    <div className="card">
      <h1 style={{ color: getColor() }}>{count}</h1>

      <h2>Counter Page</h2>
      <div>
        <button style={greenBtn} onClick={() => setCount(count + 1)}>+1</button>
        <button style={greenBtn} onClick={() => setCount(count + 5)}>+5</button>
        <button style={greenBtn} onClick={() => setCount(count + 10)}>+10</button>
      </div>

      <div>
        <button style={redBtn} onClick={() => setCount(count - 1)}>-1</button>
        <button style={redBtn} onClick={() => setCount(count - 5)}>-5</button>
        <button style={redBtn} onClick={() => setCount(count - 10)}>-10</button>
      </div>

      <br />

      <button onClick={() => setCount(0)}>Reset</button>

      <Link to="/">Back to Home</Link>
    </div>
  );
}

export default Counter;