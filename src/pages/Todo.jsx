import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";


function Todo() {

  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  useEffect(() => {
    console.log("Todo component ADDED");
  }, []);

  useEffect(() => {
    console.log("Todos updated:", todos);
  }, [todos]);

  const addTodo = (e) => {
    e.preventDefault();

    if (input.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      text: input,
      completed: false
    };

    setTodos([...todos, newTodo]);
    setInput("");
  };  

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  const startEdit = (todo) => {
    setEditId(todo.id);
    setEditText(todo.text);
  };

  const saveEdit = (id) => {

    if (editText.trim() === "") return;

    setTodos(
      todos.map(todo =>
        todo.id === id
          ? { ...todo, text: editText }
          : todo
      )
    );

    setEditId(null);
    setEditText("");
  };

  return (
    <div style={{maxWidth:"500px", margin:"auto", fontFamily:"Arial"}}>
      <h2>Todo App</h2>

      <div style={{ marginBottom: "20px" }}>
        <Link to="/">Home</Link>
      </div>


      <form onSubmit={addTodo}>
        <input
          type="text"
          placeholder="Enter todo..."
          value={input}
          onChange={(e)=>setInput(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <ul style={{listStyle:"none", padding:0}}>

        {todos.map(todo => (
          <li key={todo.id} style={{marginTop:"10px"}}>

            <input
              type="checkbox"
              checked={todo.completed}
              onChange={()=>toggleTodo(todo.id)}
            />

            {editId === todo.id ? (
              <>
                <input
                  value={editText}
                  onChange={(e)=>setEditText(e.target.value)}
                />
                <button onClick={()=>saveEdit(todo.id)}>Save</button>
              </>
            ) : (
              <>
                <span
                  style={{
                    textDecoration: todo.completed ? "line-through" : "none",
                    marginLeft:"8px",
                    marginRight:"10px"
                  }}
                >
                  {todo.text}
                </span>

                <button onClick={()=>startEdit(todo)}>Edit</button>
                <button onClick={()=>deleteTodo(todo.id)}>Delete</button>
              </>
            )}

          </li>
        ))}

      </ul>

    </div>
  );
}

export default Todo;