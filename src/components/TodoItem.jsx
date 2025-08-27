import { useState } from "react";

function TodoItem({ todo, updateTodo, deleteTodo, toggleComplete }) {
  const [isEditable, setIsEditable] = useState(false);
  const [todoMsg, setTodoMsg] = useState(todo.todo);

  // Edit the todo
  const editTodo = () => {
    updateTodo(todo.id, { ...todo, todo: todoMsg });
    setIsEditable(false);
  };

  return (
    <div className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleComplete(todo.id)}
      />
      <input
        type="text"
        value={todoMsg}
        onChange={(e) => setTodoMsg(e.target.value)}
        readOnly={!isEditable}
      />
      <button
        className="edit-btn"
        onClick={() => {
          if (todo.completed) return;
          if (isEditable) editTodo();
          else setIsEditable(true);
        }}
        disabled={todo.completed}
      >
        {isEditable ? "💾" : "✏️"}
      </button>
      <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>
        ❌
      </button>
    </div>
  );
}

export default TodoItem;
