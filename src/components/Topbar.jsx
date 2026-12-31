import { Menu, Search, Bell } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Topbar({ title, subtitle, onMenuClick }) {
  const { admin } = useAuth();
  const initials = admin?.name
    ?.split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

  return (
    <header className="sticky top-0 z-20 bg-cream/85 backdrop-blur-md border-b border-forest-100/70">
      <div className="flex items-center gap-4 px-5 lg:px-8 py-4">
        <button
          className="lg:hidden shrink-0 w-10 h-10 rounded-xl bg-white border border-forest-100 flex items-center justify-center text-forest-700 shadow-soft"
          onClick={onMenuClick}
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>

        <div className="min-w-0 mr-auto">
          <h1 className="font-display text-xl sm:text-2xl font-bold text-ink truncate">
            {title}
          </h1>
          {subtitle && (
            <p className="text-sm text-mute truncate">{subtitle}</p>
          )}
        </div>

        <div className="hidden md:flex items-center gap-2 bg-white border border-forest-100 rounded-2xl px-4 py-2.5 w-72 shadow-soft focus-within:ring-2 focus-within:ring-forest-300">
          <Search size={17} className="text-mute" />
          <input
            type="text"
            placeholder="Search anything..."
            className="bg-transparent outline-none text-sm w-full placeholder:text-mute/70"
          />
        </div>

        <button
          className="relative w-10 h-10 rounded-xl bg-white border border-forest-100 flex items-center justify-center text-forest-700 shadow-soft hover:border-forest-300 transition-colors"
          aria-label="Notifications"
        >
          <Bell size={18} />
          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-marigold text-[10px] font-bold text-white flex items-center justify-center">
            3
          </span>
        </button>

        <div className="hidden sm:flex items-center gap-2.5 pl-1">
          <div className="w-9 h-9 rounded-full bg-marigold-gradient flex items-center justify-center text-white font-semibold text-xs shadow-soft">
            {initials}
          </div>
        </div>
      </div>
    </header>
  );
}
