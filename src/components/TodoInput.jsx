import { useState } from "react";

export default function TodoInput({ addTodo }) {
  const [text, setText] = useState("");

  const submit = () => {
    if (!text.trim()) return;
    addTodo(text);
    setText("");
  };

  return (
    <div className="card">
      <input
        className="task-input"
        value={text}
        placeholder="Enter task description"
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && submit()}
      />
      <button className="primary-btn" onClick={submit}>
        Add Task
      </button>
    </div>
  );
}
