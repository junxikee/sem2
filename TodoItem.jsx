export default function TodoItem({
  id,
  label,
  isCompleted,
  toggleTodo,
  deleteTodo,
}) {
  return (
    <li className="list-group-item d-flex justify-content-between align-items-center">
      <div>
        <button
          className={`btn btn-sm btn-${isCompleted ? "success" : "light"}`}
          onClick={() => toggleTodo(id)}
        >
          <i
            className={`bi ${isCompleted ? "bi-check-square" : "bi-square"}`}
          ></i>
        </button>

        <span
          className={`ms-2 ${isCompleted ? "text-decoration-line-through" : ""}`}
        >
          {label}
        </span>
      </div>

      <div>
        <button
          className="btn btn-sm btn-danger"
          onClick={() => deleteTodo(id)}
        >
          <i className="bi bi-trash"></i>
        </button>
      </div>
    </li>
  );
}
