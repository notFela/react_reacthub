import { Search, Bell } from "lucide-react";
import { useState } from "react";

export default function TopNav({ title, version = "v18.3.0" }) {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="h-14 flex items-center justify-between px-6 border-b border-white/5 bg-[#0d1117]/80 backdrop-blur-xl sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <h1 className="text-[#58a6ff] font-semibold text-base tracking-tight">
          {title}
        </h1>
        <span className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-white/40 border border-white/10 font-mono">
          {version}
        </span>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() => setSearchOpen(!searchOpen)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/40 text-sm transition-all group"
        >
          <Search size={14} />
          <span className="hidden sm:block">Search...</span>
          <kbd className="hidden sm:block text-xs px-1.5 py-0.5 rounded bg-white/10 text-white/30 font-mono">
            ⌘K
          </kbd>
        </button>

        <button className="relative p-2 rounded-lg hover:bg-white/5 transition-colors">
          <Bell size={16} className="text-white/40" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-[#58a6ff] rounded-full"></span>
        </button>

        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-xs font-bold text-white cursor-pointer select-none">
          JD
        </div>
      </div>
    </header>
  );
}
