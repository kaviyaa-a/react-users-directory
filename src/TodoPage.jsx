import { useEffect, useState } from "react";
import TodoApp from "./TodoList/todo";
import "./TodoList/todo.css";
// import Users from "./Users";

export default function TodoPage() {

  const [tasks, setTask] = useState(() => {
    const saved = localStorage.getItem("task")
  return saved ? JSON.parse(saved) : [];
});

  useEffect(() => {
    localStorage.setItem("task", JSON.stringify(tasks))
  }, [tasks]);


  const [text, setText] = useState("");
  const [error, setError] = useState("");

  function addTask() {
    const trimmed = text.trim();
    if (!trimmed) {
      setError("Plaese enter a task");
      return;
    }

    const alreadyTaken = tasks.some(
      (task) => task.text.toLowerCase() === trimmed.toLowerCase(),
    );

   if(alreadyTaken){
    setError("Task already taken");
    return
   }

    setTask([...tasks, { id: Date.now(), text: trimmed, done: false }]);
    setText("");
    setError(false);
  }

  function deleteTask(id) {
    setTask(tasks.filter((task) => task.id !== id));
  }

  function toggleTask(id) {
    setTask(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );
  }

  const doneCount = tasks.filter((task) => task.done).length;
  const activeCount = tasks.length - doneCount;

  return (
    <>
      <div className="container-fluid border box" style={{ width: "450px" }}>
        <h4>To-Do List</h4>

        <div>
          <div className="row gap-3 mt-4 px-3 first">
            <input
              className="col form-control "
              type="text"
              placeholder="Enter a task"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <button className="col btn" onClick={addTask}>
              Add
            </button>
          </div>
        </div>

        {error && (
          <span value={error} className="d-block text-start ms-2 error">
            {error}
          </span>
        )}

        <div className="row second gap-2 p-3">
          <span className="col bg-primary-subtle text-primary ">
            All ({tasks.length})
          </span>
          <span className="col bg-light">Active ({activeCount})</span>{" "}
          <span className="col bg-light">Done ({doneCount})</span>
        </div>

        {tasks.map((task) => (
          <TodoApp
            key={task.id}
            text={task.text}
            done={task.done}
            onDelete={() => deleteTask(task.id)}
            onToggle={() => toggleTask(task.id)}
          />
        ))}
      </div>
    </>
  );
}
