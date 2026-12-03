import TodoItem from "./TodoItem";

export default function TodoList({ todoList, toggleTodo, deleteTodo }) {
  return (
    <ul className="list-group">
      {todoList.map((task) => (
        <TodoItem
          key={task.id}
          {...task}
          toggleTodo={toggleTodo}
          deleteTodo={deleteTodo}
        />
      ))}
    </ul>
  );
}
