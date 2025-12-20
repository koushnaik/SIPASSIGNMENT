import { useState } from "react";

export default function TodoItem({
  todo,
  toggleTodo,
  deleteTodo,
  editTodo
}) {
  const [edit, setEdit] = useState(false);
  const [text, setText] = useState(todo.text);

  const save = () => {
    editTodo(todo.id, text);
    setEdit(false);
  };

  return (
    <div className={`task-row ${todo.completed ? "done" : ""}`}>
      {edit ? (
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onBlur={save}
          onKeyDown={(e) => e.key === "Enter" && save()}
        />
      ) : (
        <span onClick={() => toggleTodo(todo.id)}>
          {todo.text}
        </span>
      )}

      <div className="actions">
        <button onClick={() => setEdit(!edit)}>Edit</button>
        <button onClick={() => deleteTodo(todo.id)}>Delete</button>
      </div>
    </div>
  );
}
