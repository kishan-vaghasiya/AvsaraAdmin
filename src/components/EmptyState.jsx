export default function EmptyState({ icon, title, subtitle }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6">
      <div className="w-16 h-16 rounded-full bg-forest-50 flex items-center justify-center text-3xl mb-4">
        {icon}
      </div>
      <p className="font-display font-bold text-ink text-lg">{title}</p>
      {subtitle && <p className="text-sm text-mute mt-1 max-w-xs">{subtitle}</p>}
    </div>
  );
}
