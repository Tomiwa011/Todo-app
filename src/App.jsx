import { useState } from "react";
import "./App.css";

function App() {
  return <Todo />;
}

function Todo() {
  const [inputValue, setInputValue] = useState("");
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");

  const handleInputChange = (event) => {
    setInputValue(event.target.value);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && inputValue.trim() !== "") {
      setTodos([...todos, { text: inputValue, completed: false }]);
      setInputValue("");
    }
  };

  const toggleTodo = (index) => {
    const newTodos = [...todos];
    newTodos[index].completed = !newTodos[index].completed;
    setTodos(newTodos);
  };

  const clearCompleted = () => {
    setTodos(todos.filter((todo) => !todo.completed));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  return (
    <div className="sss1">
      <h1 className="todo">TODO</h1>

      {/* Input row */}
      <div className="input">
        <input
          className="input-text"
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder="Create a new todo..."
        />
       
      </div>

      {/* Todo list */}
      <div className="list">
        {filteredTodos.map((todo, index) => (
          <div key={index} className="list-item">
            <input
              className="check"
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(index)}
              
            />
           
            <span
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
                color: todo.completed ? "gray" : "black",
              }}
              
            >
              {todo.text}
              
            </span>
          
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="bottom">
        <div className="items-left">
          <p>{todos.filter((t) => !t.completed).length} items left</p>
        </div>
        <div className="filters">
          <p
            className={`filter ${filter === "all" ? "active" : ""}`}
            onClick={() => setFilter("all")}
          >
            All
          </p>
          <p
            className={`filter ${filter === "active" ? "active" : ""}`}
            onClick={() => setFilter("active")}
          >
            Active
          </p>
          <p
            className={`filter ${filter === "completed" ? "active" : ""}`}
            onClick={() => setFilter("completed")}
          >
            Completed
          </p>
        </div>
        <div className="clear-completed" onClick={clearCompleted}>
          <p>Clear Completed</p>
        </div>
      </div>
    </div>
  );
}

export default App;

