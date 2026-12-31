import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

const pageMeta = {
  "/": { title: "Dashboard", subtitle: "Welcome back — here's how SmartKhedut is doing today" },
  "/trade": { title: "Trade Categories", subtitle: "Manage crop categories shown in the Trade section" },
  "/trade-listings": { title: "Trade Listings", subtitle: "Add & manage product posts shown in the app's Trade tab" },
  "/market": { title: "Market Categories", subtitle: "Manage livestock, machinery & vehicle categories" },
  "/market-listings": { title: "Market Listings", subtitle: "Add & manage advertisements shown in the app's Market tab" },
  "/users": { title: "Users", subtitle: "View farmers on the platform and manage access" },
  "/schemes": { title: "Government Schemes", subtitle: "Manage schemes shown to farmers" },
};

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const meta = pageMeta[location.pathname] || { title: "SmartKhedut Admin" };

  return (
    <div className="min-h-screen flex bg-cream">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 min-w-0 flex flex-col">
        <Topbar
          title={meta.title}
          subtitle={meta.subtitle}
          onMenuClick={() => setSidebarOpen(true)}
        />
        <main className="flex-1 px-5 lg:px-8 py-6 leaf-texture">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
