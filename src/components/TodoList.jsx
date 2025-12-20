import TodoItem from "./TodoItem";

export default function TodoList(props) {
  return (
    <ul className="todo-list">
      {props.todos.map(todo => (
        <TodoItem key={todo.id} {...props} todo={todo} />
      ))}
    </ul>
  );
}
