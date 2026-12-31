import { NavLink, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LayoutGrid,
  Sprout,
  Tractor,
  Users,
  ScrollText,
  LogOut,
  X,
  ShoppingBasket,
  Megaphone,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const navSections = [
  {
    label: null,
    items: [{ to: "/", label: "Dashboard", icon: LayoutGrid, end: true }],
  },
  {
    label: "Trade Marketplace",
    items: [
      { to: "/trade", label: "Categories", icon: Sprout },
      { to: "/trade-listings", label: "Product Posts", icon: ShoppingBasket },
    ],
  },
  {
    label: "Khedut Bazar (Market)",
    items: [
      { to: "/market", label: "Categories", icon: Tractor },
      { to: "/market-listings", label: "Advertisements", icon: Megaphone },
    ],
  },
  {
    label: "Platform",
    items: [
      { to: "/users", label: "Users", icon: Users },
      { to: "/schemes", label: "Schemes", icon: ScrollText },
    ],
  },
];

export default function Sidebar({ open, onClose }) {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <>
      {/* mobile scrim */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-ink/40 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed z-40 inset-y-0 left-0 w-72 bg-forest-gradient text-white flex flex-col
        transition-transform duration-300 lg:translate-x-0 lg:static lg:z-auto
        ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* decorative drifting blobs, echoing the farmer app's hero */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-10 -right-14 w-52 h-52 rounded-full bg-white/10 animate-drift-slow" />
          <div className="absolute bottom-24 -left-16 w-40 h-40 rounded-full bg-marigold/10 animate-drift" />
        </div>

        <div className="relative flex items-center justify-between px-6 pt-7 pb-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center text-2xl shadow-inner">
              🌾
            </div>
            <div>
              <p className="font-display font-bold text-lg leading-tight tracking-tight">
                SmartKhedut
              </p>
              <p className="text-[11px] text-forest-100/80 tracking-wide text-forest-50">
                Admin Console
              </p>
            </div>
          </div>
          <button
            className="lg:hidden text-white/80 hover:text-white"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>

        <nav className="relative flex-1 px-4 mt-2 overflow-y-auto">
          {navSections.map((section, si) => (
            <div key={si} className={si === 0 ? "mb-1" : "mt-5"}>
              {section.label && (
                <p className="px-4 mb-1.5 text-[11px] font-bold uppercase tracking-wider text-white/45">
                  {section.label}
                </p>
              )}
              <div className="space-y-1.5">
                {section.items.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `group relative flex items-center gap-3 px-4 py-3 rounded-2xl text-[15px] font-medium transition-colors
                      ${isActive ? "text-forest-900" : "text-white/85 hover:text-white hover:bg-white/10"}`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {isActive && (
                          <motion.span
                            layoutId="active-nav-pill"
                            className="absolute inset-0 rounded-2xl bg-marigold shadow-lift"
                            transition={{ type: "spring", stiffness: 400, damping: 32 }}
                          />
                        )}
                        <item.icon
                          size={19}
                          strokeWidth={2.2}
                          className="relative z-10 shrink-0"
                        />
                        <span className="relative z-10">{item.label}</span>
                      </>
                    )}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="relative px-4 pb-6 pt-4">
          <div className="rounded-2xl bg-white/10 p-4 mb-3">
            <p className="text-xs text-white/70 mb-1">Signed in as</p>
            <p className="font-semibold text-sm truncate">{admin?.name}</p>
            <p className="text-xs text-white/60 truncate">{admin?.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 rounded-2xl border border-white/20 py-2.5 text-sm font-semibold text-white/90 hover:bg-white/10 transition-colors"
          >
            <LogOut size={16} />
            Log out
          </button>
        </div>
      </aside>
    </>
  );
}
