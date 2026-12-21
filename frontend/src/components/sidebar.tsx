import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ListTodo,
  Columns3,
  CalendarDays,
  Bot,
  BarChart3,
  Settings,
  Sparkles,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "My Tasks", path: "/tasks", icon: ListTodo },
  { name: "Kanban", path: "/kanban", icon: Columns3 },
  { name: "Calendar", path: "/calendar", icon: CalendarDays },
  { name: "AI Assistant", path: "/ai-assistant", icon: Bot },
  { name: "Analytics", path: "/analytics", icon: BarChart3 },
  { name: "Settings", path: "/settings", icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="w-64 shrink-0 min-h-screen bg-slate-900 border-r border-slate-800 p-5">
      <div className="flex items-center gap-3 mb-10">
        <Sparkles className="text-violet-500" />
        <h1 className="text-xl font-bold text-white">
          TaskFlow AI
        </h1>
      </div>

      <nav className="space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-4 py-3 transition ${
                isActive
                  ? "bg-violet-600 text-white"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`
            }
          >
            <item.icon size={20} />
            {item.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
