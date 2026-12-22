import { useState } from "react";
import type { FormEvent } from "react";
import type { Priority } from "../types/task";
import { useTasks } from "../context/TaskContext";

export default function TaskForm() {
  const { addTask } = useTasks();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Priority>("Medium");
  const [dueDate, setDueDate] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!title.trim()) return;

    addTask({
      id: crypto.randomUUID(),
      title: title.trim(),
      description,
      priority,
      status: "Pending",
      dueDate,
      createdAt: new Date().toISOString(),
    });

    setTitle("");
    setDescription("");
    setPriority("Medium");
    setDueDate("");
  };

  const inputStyle =
    "w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white outline-none focus:border-violet-500";

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-xl border border-slate-800 bg-slate-900 p-6"
    >
      <h2 className="text-xl font-semibold">
        Create New Task
      </h2>

      <input
        className={inputStyle}
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <textarea
        className={inputStyle}
        placeholder="Task description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <select
        className={inputStyle}
        value={priority}
        onChange={(e) =>
          setPriority(e.target.value as Priority)
        }
      >
        <option value="Low">Low Priority</option>
        <option value="Medium">Medium Priority</option>
        <option value="High">High Priority</option>
      </select>

      <input
        type="date"
        className={inputStyle}
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        required
      />

      <button
        type="submit"
        className="w-full rounded-lg bg-violet-600 p-3 font-medium hover:bg-violet-700"
      >
        Add Task
      </button>
    </form>
  );
}