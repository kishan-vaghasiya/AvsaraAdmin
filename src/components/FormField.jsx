export default function FormField({ label, children, required }) {
  return (
    <label className="block mb-4">
      <span className="text-sm font-semibold text-ink mb-1.5 block">
        {label}
        {required && <span className="text-marigold-deep"> *</span>}
      </span>
      {children}
    </label>
  );
}

export const inputClass =
  "w-full rounded-xl border border-forest-100 bg-cream/60 px-4 py-2.5 text-sm text-ink placeholder:text-mute/60 outline-none focus:ring-2 focus:ring-forest-300 focus:border-forest-300 transition-shadow";
