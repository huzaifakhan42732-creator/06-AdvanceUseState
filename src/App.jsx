import React, { useState } from "react";

function TodoList() {
  const [todos, setTodos] = useState(["Learn React"]);

  const addTodo = () => {
    setTodos([...todos, "Build project"]); // use spread to avoid mutation
  };

  return (
    <div>
      <h1>Todos</h1>
      <ul>
        {todos.map((todo, index) => (
          <li key={index}>{todo}</li>
        ))}
      </ul>
      <button onClick={addTodo}>Add Todo</button>
    </div>
  );
}

export default TodoList;







