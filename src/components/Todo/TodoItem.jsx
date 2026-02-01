const TodoItem = ({ task, toggleTask }) => {
  return (
    <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-lg shadow-sm">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
        className="accent-blue-600"
      />
      <span
        className={`flex-1 ${
          task.completed
            ? "line-through text-gray-400"
            : "text-gray-800"
        }`}
      >
        {task.text}
      </span>
    </div>
  );
};

export default TodoItem;
