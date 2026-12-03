import { useState } from "react";

export default function AddTodoForm({ addTodo }) {
  const [input, setInput] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (input.trim() === "") {
      return;
    }

    addTodo(input.trim());

    setInput("");
  }

  return (
    <div className="mt-4">
      <form
        className="d-flex justify-content-between align-items-center"
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          className="form-control"
          placeholder="Add new item..."
          value={input}
          onChange={(event) => setInput(event.target.value)}
          required
        />

        <button type="submit" className="btn btn-primary btn-sm rounded ms-2">
          Add
        </button>
      </form>
    </div>
  );
}
