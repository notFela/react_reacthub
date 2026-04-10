import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  Terminal,
  User,
  Settings,
} from "lucide-react";

const navItems = [
  { icon: LayoutDashboard, to: "/", label: "Dashboard" },
  { icon: FileText, to: "/articles", label: "Articles" },
  { icon: Terminal, to: "/playground", label: "Playground" },
  { icon: User, to: "/about", label: "About" },
];

export default function SideFooter() {
  return (
    <aside className="w-[60px] flex flex-col items-center py-4 gap-2 border-r border-white/5 bg-[#0d1117] shrink-0">
      {/* Logo */}
      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center mb-3 cursor-pointer">
        <span className="text-white font-bold text-sm font-mono">&gt;_</span>
      </div>

      <nav className="flex flex-col items-center gap-1 flex-1">
        {navItems.map(({ icon: Icon, to, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            title={label}
            className={({ isActive }) =>
              `w-10 h-10 rounded-xl flex items-center justify-center transition-all group relative ${
                isActive
                  ? "bg-[#58a6ff]/15 text-[#58a6ff]"
                  : "text-white/30 hover:text-white/70 hover:bg-white/5"
              }`
            }
          >
            <Icon size={18} />
          </NavLink>
        ))}
      </nav>

      <button
        title="Settings"
        className="w-10 h-10 rounded-xl flex items-center justify-center text-white/30 hover:text-white/70 hover:bg-white/5 transition-all"
      >
        <Settings size={18} />
      </button>
    </aside>
  );
}
