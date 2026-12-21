import { Bell, Search, CircleUserRound } from "lucide-react";

export default function Navbar() {
  return (
    <header className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-6 py-4">
      <div className="flex items-center gap-3 text-slate-400">
        <Search size={20} />

        <input
          type="text"
          placeholder="Search tasks..."
          className="bg-transparent outline-none text-white"
        />
      </div>

      <div className="flex items-center gap-5 text-slate-300">
        <Bell size={22} />
        <CircleUserRound size={28} />
      </div>
    </header>
  );
}
