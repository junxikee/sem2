import { useState } from "react";
import AddTodoForm from "./AddTodoForm";
import TodoList from "./TodoList";

function App() {
  const [todoList, setTodoList] = useState([
    {
      id: 1,
      label: "Task 1",
      isCompleted: true,
    },
    {
      id: 2,
      label: "Task 2",
      isCompleted: false,
    },
    {
      id: 3,
      label: "Task 3",
      isCompleted: false,
    },
  ]);

  // Add new task
  function addTodo(label) {
    const newTodo = {
      id: Date.now(),
      label: label,
      isCompleted: false,
    };

    setTodoList([...todoList, newTodo]);
  }

  // Mark task as completed
  function toggleTodo(id) {
    setTodoList(
      todoList.map((task) =>
        task.id === id ? { ...task, isCompleted: !task.isCompleted } : task,
      ),
    );
  }

  // Delete task
  function deleteTodo(id) {
    setTodoList(todoList.filter((task) => task.id !== id));
  }

  return (
    <div
      className="card rounded shadow-sm"
      style={{
        maxWidth: "500px",
        margin: "60px auto",
      }}
    >
      <div className="card-body">
        <h3 className="card-title mb-3">My Todo List</h3>

        <TodoList
          todoList={todoList}
          toggleTodo={toggleTodo}
          deleteTodo={deleteTodo}
        />

        <AddTodoForm addTodo={addTodo} />
      </div>
    </div>
  );
}

export default App;
