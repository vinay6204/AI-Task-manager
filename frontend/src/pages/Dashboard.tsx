import {
  ListTodo,
  CircleCheck,
  Clock,
  CalendarClock,
  Sparkles,
  Plus,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import StatsCard from "../components/StatsCard";
import { useTasks } from "../context/TaskContext";

export default function Dashboard() {
  const navigate = useNavigate();
  const { tasks } = useTasks();

  const countByStatus = (status: string) =>
    tasks.filter((task) => task.status === status).length;

  return (
    <div className="space-y-6">

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>

          <p className="mt-2 text-slate-400">
            Manage your tasks smarter with AI.
          </p>
        </div>

        <button
          onClick={() => navigate("/tasks")}
          className="flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-3 hover:bg-violet-700"
        >
          <Plus size={20} />
          New Task
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <StatsCard
          title="Total Tasks"
          value={tasks.length}
          icon={ListTodo}
          color="text-violet-400"
        />

        <StatsCard
          title="Completed"
          value={countByStatus("Completed")}
          icon={CircleCheck}
          color="text-green-400"
        />

        <StatsCard
          title="In Progress"
          value={countByStatus("In Progress")}
          icon={Clock}
          color="text-blue-400"
        />

        <StatsCard
          title="Pending"
          value={countByStatus("Pending")}
          icon={CalendarClock}
          color="text-yellow-400"
        />

      </div>

      <div className="rounded-xl border border-violet-800 bg-violet-950/40 p-6">

        <div className="flex items-center gap-3">
          <Sparkles className="text-violet-400" />
          <h2 className="text-xl font-semibold">
            AI Daily Planner
          </h2>
        </div>

        <p className="mt-3 text-slate-400">
          Let AI analyze your tasks and create a productive
          daily schedule for you.
        </p>

        <button className="mt-5 rounded-lg bg-violet-600 px-5 py-3 hover:bg-violet-700">
          Generate My Plan
        </button>

      </div>

    </div>
  );
}