const STYLES = {
  active: "bg-forest-50 text-forest-600",
  pending: "bg-marigold-light/40 text-marigold-deep",
  rejected: "bg-red-50 text-red-500",
};

const LABELS = {
  active: "Active",
  pending: "Pending review",
  rejected: "Rejected",
};

export default function StatusBadge({ status = "active" }) {
  return (
    <span
      className={`text-[11px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full ${STYLES[status] || STYLES.pending}`}
    >
      {LABELS[status] || status}
    </span>
  );
}
