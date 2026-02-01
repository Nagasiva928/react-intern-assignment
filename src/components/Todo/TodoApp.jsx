import { useEffect, useState } from "react";
import FilterControls from "./FilterControls";
import TodoItem from "./TodoItem";

const TodoApp = () => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks"));
    if (saved) setTasks(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text) => {
    setTasks([...tasks, { id: Date.now(), text, completed: false }]);
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  return (
    <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-2xl font-semibold text-center mb-4">
        📝 Todo App
      </h2>

      <input
        placeholder="Add task and press Enter"
        className="w-full border rounded-lg px-3 py-2 mb-4
                   focus:ring-2 focus:ring-blue-500 outline-none"
        onKeyDown={(e) => {
          if (e.key === "Enter" && e.target.value.trim()) {
            addTask(e.target.value);
            e.target.value = "";
          }
        }}
      />

      <FilterControls setFilter={setFilter} />

      {filteredTasks.length === 0 && (
        <p className="text-center text-gray-500 mt-4">
          No tasks found
        </p>
      )}

      <div className="space-y-2 mt-4">
        {filteredTasks.map((task) => (
          <TodoItem
            key={task.id}
            task={task}
            toggleTask={toggleTask}
          />
        ))}
      </div>
    </div>
  );
};

export default TodoApp;
