import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Search, MapPin, Phone, BadgeCheck, Sprout } from "lucide-react";
import Toggle from "../components/Toggle";
import EmptyState from "../components/EmptyState";
import { inputClass } from "../components/FormField";
import { listUsers, updateUserStatus } from "../services/userService";

const filters = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "deactivated", label: "Deactivated" },
];

// Backend User doesn't track crops (that's app-side profile data the seed
// data never populated) — show a placeholder instead of hiding the column.
const normalize = (u) => ({
  id: u._id,
  name: u.username,
  phone: u.mobile,
  location: u.location || "—",
  crops: u.crops || "—",
  joined: u.createdAt,
  status: u.status,
  verified: u.verified,
});

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    async function fetchUsers() {
      setLoading(true);
      setError("");
      try {
        const res = await listUsers({ search: query || undefined, status: filter });
        setUsers(res.data.map(normalize));
      } catch (err) {
        setError(err.message || "Could not load users");
      } finally {
        setLoading(false);
      }
    }
    const t = setTimeout(fetchUsers, 250); // light debounce while typing a search
    return () => clearTimeout(t);
  }, [query, filter]);

  const filtered = users; // filtering now happens server-side via query/status params

  async function toggleStatus(id) {
    const target = users.find((u) => u.id === id);
    if (!target) return;
    const nextStatus = target.status === "active" ? "deactivated" : "active";
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, status: nextStatus } : u)));
    try {
      await updateUserStatus(id, nextStatus);
    } catch (err) {
      setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, status: target.status } : u)));
      setError(err.message || "Could not update user status");
    }
  }

  const activeCount = users.filter((u) => u.status === "active").length;

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between mb-5">
        <div className="relative w-full sm:w-80">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-mute" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, phone or location..."
            className={`${inputClass} pl-11 bg-white`}
          />
        </div>
        <div className="flex items-center gap-2">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${
                filter === f.key
                  ? "bg-forest-500 text-white shadow-soft"
                  : "bg-white text-ink border border-forest-100 hover:bg-forest-50"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-4 mb-5 text-sm text-mute">
        <span>
          <span className="font-semibold text-ink">{filtered.length}</span> shown
        </span>
        <span className="w-1 h-1 rounded-full bg-mute/40" />
        <span>
          <span className="font-semibold text-forest-600">{activeCount}</span> active of{" "}
          {users.length}
        </span>
      </div>

      {error && (
        <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-2.5">
          {error}
        </div>
      )}

      {loading ? (
        <div className="bg-white rounded-3xl border border-forest-50">
          <EmptyState icon="⏳" title="Loading farmers..." subtitle="" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-3xl border border-forest-50">
          <EmptyState icon="🧑‍🌾" title="No farmers found" subtitle="Try a different search or filter." />
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-forest-50 shadow-soft overflow-hidden">
          {/* table header — desktop only */}
          <div className="hidden lg:grid grid-cols-[2fr_1.4fr_1.6fr_1.4fr_1fr_auto] gap-4 px-6 py-3 text-xs font-semibold uppercase tracking-wide text-mute border-b border-forest-50 bg-cream/50">
            <span>Farmer</span>
            <span>Phone</span>
            <span>Location</span>
            <span>Crops</span>
            <span>Joined</span>
            <span className="text-right">Status</span>
          </div>

          <div className="divide-y divide-forest-50">
            {filtered.map((u, i) => (
              <motion.div
                key={u.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: Math.min(i * 0.03, 0.3) }}
                className="grid grid-cols-1 lg:grid-cols-[2fr_1.4fr_1.6fr_1.4fr_1fr_auto] gap-2 lg:gap-4 px-6 py-4 items-center hover:bg-cream/40 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-forest-50 text-forest-700 font-semibold text-sm flex items-center justify-center shrink-0">
                    {u.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink flex items-center gap-1.5 truncate">
                      {u.name}
                      {u.verified && <BadgeCheck size={14} className="text-forest-500 shrink-0" />}
                    </p>
                    <p className="text-xs text-mute lg:hidden">{u.phone}</p>
                  </div>
                </div>

                <div className="hidden lg:flex items-center gap-1.5 text-sm text-ink/80">
                  <Phone size={13} className="text-mute" />
                  {u.phone}
                </div>

                <div className="flex items-center gap-1.5 text-sm text-ink/80">
                  <MapPin size={13} className="text-mute shrink-0" />
                  <span className="truncate">{u.location}</span>
                </div>

                <div className="hidden lg:flex items-center gap-1.5 text-sm text-ink/80 truncate">
                  <Sprout size={13} className="text-mute shrink-0" />
                  <span className="truncate">{u.crops}</span>
                </div>

                <div className="hidden lg:block text-sm text-mute">
                  {new Date(u.joined).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                </div>

                <div className="flex items-center justify-between lg:justify-end gap-3 mt-1 lg:mt-0">
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full lg:hidden ${
                      u.status === "active" ? "bg-forest-50 text-forest-600" : "bg-red-50 text-red-500"
                    }`}
                  >
                    {u.status === "active" ? "Active" : "Deactivated"}
                  </span>
                  <Toggle checked={u.status === "active"} onChange={() => toggleStatus(u.id)} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
