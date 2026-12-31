import { motion } from "framer-motion";
import { Pencil, Trash2 } from "lucide-react";
import Toggle from "./Toggle";

export default function CategoryCard({ category, onEdit, onDelete, onToggle, accent = "forest" }) {
  const ring = accent === "marigold" ? "group-hover:border-marigold/40" : "group-hover:border-forest-300/50";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative bg-white rounded-3xl p-5 border border-forest-50 shadow-soft hover:shadow-card transition-all ${ring} ${
        !category.active ? "opacity-60" : ""
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="w-14 h-14 rounded-2xl bg-cream flex items-center justify-center text-3xl shadow-inner">
          {category.icon}
        </div>
        <Toggle checked={category.active} onChange={() => onToggle(category.id)} size="sm" />
      </div>

      <p className="font-display font-bold text-ink text-base leading-tight">{category.name}</p>
      <p className="text-xs text-mute mb-3">{category.nameEn}</p>

      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-forest-600 bg-forest-50 px-2.5 py-1 rounded-full">
          {category.listings} listings
        </span>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(category)}
            className="w-8 h-8 rounded-full bg-forest-50 text-forest-700 flex items-center justify-center hover:bg-forest-100"
            aria-label="Edit category"
          >
            <Pencil size={14} />
          </button>
          <button
            onClick={() => onDelete(category)}
            className="w-8 h-8 rounded-full bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-100"
            aria-label="Delete category"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {!category.active && (
        <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wide bg-ink/80 text-white px-2 py-0.5 rounded-full">
          Hidden
        </span>
      )}
    </motion.div>
  );
}
