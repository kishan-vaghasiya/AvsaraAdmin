import { useEffect, useState } from "react";
import { Users, Sprout, Tractor, ScrollText, Clock3, ShieldAlert } from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
} from "recharts";
import StatCard from "../components/StatCard";
import { getDashboardStats } from "../services/dashboardService";
import { listUsers } from "../services/userService";

const SPLIT_COLORS = { Trade: "#F9A825", Market: "#2E7D32", Schemes: "#81C784" };

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    tradeListings: 0,
    marketListings: 0,
    schemes: 0,
    pendingApprovals: 0,
  });
  const [userGrowth, setUserGrowth] = useState([]);
  const [listingSplit, setListingSplit] = useState([]);
  const [recentUsers, setRecentUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError("");
      try {
        const [statsData, usersRes] = await Promise.all([
          getDashboardStats(),
          listUsers({ page: 1, limit: 5 }),
        ]);
        setStats(statsData);
        setUserGrowth(statsData.userGrowth || []);
        setListingSplit((statsData.listingSplit || []).map((s) => ({ ...s, color: SPLIT_COLORS[s.name] || "#999" })));
        setRecentUsers(usersRes.data.map((u) => ({ id: u._id, name: u.username, location: u.location || "—", status: u.status })));
      } catch (err) {
        setError(err.message || "Could not load dashboard data");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) {
    return <p className="text-sm text-mute">Loading dashboard…</p>;
  }

  return (
    <div className="space-y-6">
      {error && (
        <div className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-2.5">
          {error}
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard icon={Users} label="Total farmers" value={stats.totalUsers} accent="forest" delta="+8.2%" />
        <StatCard icon={Sprout} label="Trade listings" value={stats.tradeListings} accent="marigold" delta="+4.1%" />
        <StatCard icon={Tractor} label="Market listings" value={stats.marketListings} accent="sage" delta="+11%" />
        <StatCard icon={ScrollText} label="Active schemes" value={stats.schemes} accent="forest" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2 bg-white rounded-3xl p-6 shadow-soft border border-forest-50">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="font-display font-bold text-lg text-ink">Farmer growth</h2>
              <p className="text-sm text-mute">New sign-ups across the last 7 months</p>
            </div>
            <span className="text-xs font-semibold text-forest-600 bg-forest-50 px-3 py-1.5 rounded-full">
              +91% since March
            </span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={userGrowth} margin={{ left: -18, right: 8, top: 8 }}>
                <defs>
                  <linearGradient id="growthFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2E7D32" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#2E7D32" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="#EAF4EA" />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#6C7B6D", fontSize: 12 }}
                />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#6C7B6D", fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: 14,
                    border: "1px solid #CDE5CE",
                    fontSize: 13,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="users"
                  stroke="#2E7D32"
                  strokeWidth={2.5}
                  fill="url(#growthFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-soft border border-forest-50 flex flex-col">
          <h2 className="font-display font-bold text-lg text-ink mb-1">Listings by section</h2>
          <p className="text-sm text-mute mb-2">Where farmer activity is happening</p>
          <div className="flex-1 flex items-center justify-center">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={listingSplit}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={54}
                  outerRadius={80}
                  paddingAngle={4}
                  cornerRadius={8}
                >
                  {listingSplit.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 14, border: "1px solid #CDE5CE", fontSize: 13 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-2">
            {listingSplit.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-ink/80">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
                  {item.name}
                </span>
                <span className="font-semibold text-ink">{item.value.toLocaleString("en-IN")}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2 bg-white rounded-3xl p-6 shadow-soft border border-forest-50">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-bold text-lg text-ink">Recently joined farmers</h2>
            <span className="text-sm font-semibold text-forest-600">View all</span>
          </div>
          <div className="divide-y divide-forest-50">
            {recentUsers.map((u) => (
              <div key={u.id} className="flex items-center gap-3 py-3">
                <div className="w-10 h-10 rounded-full bg-forest-50 flex items-center justify-center text-forest-700 font-semibold text-sm shrink-0">
                  {u.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-ink truncate">{u.name}</p>
                  <p className="text-xs text-mute truncate">{u.location}</p>
                </div>
                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full shrink-0 ${
                    u.status === "active"
                      ? "bg-forest-50 text-forest-600"
                      : "bg-red-50 text-red-500"
                  }`}
                >
                  {u.status === "active" ? "Active" : "Deactivated"}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-soft border border-forest-50 space-y-4">
          <h2 className="font-display font-bold text-lg text-ink">Needs attention</h2>
          <div className="flex items-start gap-3 bg-marigold-light/25 rounded-2xl p-4">
            <Clock3 size={18} className="text-marigold-deep mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-ink">{stats.pendingApprovals} listings pending review</p>
              <p className="text-xs text-mute mt-0.5">Trade &amp; market posts awaiting moderation</p>
            </div>
          </div>
          <div className="flex items-start gap-3 bg-red-50 rounded-2xl p-4">
            <ShieldAlert size={18} className="text-red-500 mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-ink">Check the Users tab for deactivated accounts</p>
              <p className="text-xs text-mute mt-0.5">Filter by "Deactivated" to review reported farmers</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
