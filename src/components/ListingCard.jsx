import { motion } from "framer-motion";
import { Pencil, Trash2, BadgeCheck, Star, ImageOff, User, Check } from "lucide-react";
import StatusBadge from "./StatusBadge";

export default function ListingCard({
  image,
  verified,
  status,
  title,
  subtitle,
  priceLabel,
  meta = [],
  rating,
  postedBy,
  onEdit,
  onDelete,
  onApprove,
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="group relative bg-white rounded-3xl overflow-hidden border border-forest-50 shadow-soft hover:shadow-card transition-all"
    >
      <div className="relative h-36 bg-cream">
        {image ? (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-mute/40">
            <ImageOff size={26} />
          </div>
        )}

        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
          {verified && (
            <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-forest-500 text-white px-2 py-1 rounded-full shadow-soft">
              <BadgeCheck size={12} />
              Verified
            </span>
          )}
        </div>
        <div className="absolute top-2.5 right-2.5">
          <StatusBadge status={status} />
        </div>

        <div className="absolute inset-x-0 bottom-0 flex items-center justify-end gap-1.5 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
          {onApprove && status === "pending" && (
            <button
              onClick={onApprove}
              className="w-8 h-8 rounded-full bg-forest-500 text-white flex items-center justify-center shadow-soft hover:bg-forest-600"
              aria-label="Approve listing"
              title="Approve & verify"
            >
              <Check size={14} />
            </button>
          )}
          <button
            onClick={onEdit}
            className="w-8 h-8 rounded-full bg-white/95 text-forest-700 flex items-center justify-center shadow-soft hover:bg-white"
            aria-label="Edit listing"
          >
            <Pencil size={14} />
          </button>
          <button
            onClick={onDelete}
            className="w-8 h-8 rounded-full bg-white/95 text-red-500 flex items-center justify-center shadow-soft hover:bg-white"
            aria-label="Delete listing"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <div className="p-4">
        <p className="font-display font-bold text-ink text-[15px] leading-tight truncate">
          {title}
        </p>
        {subtitle && <p className="text-xs text-mute truncate mt-0.5">{subtitle}</p>}

        <p className="text-lg font-bold text-forest-600 mt-2">{priceLabel}</p>

        <div className="space-y-1 mt-2.5">
          {meta.map((row, i) => (
            <div key={i} className="flex items-center gap-1.5 text-xs text-mute truncate">
              <row.icon size={13} className="shrink-0 text-forest-400" />
              <span className="truncate">{row.text}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between mt-3 pt-3 border-t border-forest-50">
          {rating ? (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-marigold-deep">
              <Star size={13} className="fill-marigold text-marigold" />
              {rating}
            </span>
          ) : (
            <span />
          )}
          {postedBy && (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-mute bg-cream px-2 py-1 rounded-full">
              <User size={11} />
              {postedBy === "admin" ? "Admin post" : "Farmer post"}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
