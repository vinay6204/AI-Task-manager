import TaskForm from "../components/TaskForm";

export default function Tasks() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">My Tasks</h1>

      <p className="text-slate-400">
        Create and manage your daily tasks.
      </p>

      <TaskForm />
    </div>
  );
}