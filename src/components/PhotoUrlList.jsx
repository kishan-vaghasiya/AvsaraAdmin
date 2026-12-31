import { ImagePlus, Trash2, ImageOff } from "lucide-react";

export default function PhotoUrlList({ photos, onChange, max = 5 }) {
  function updateAt(i, value) {
    const next = [...photos];
    next[i] = value;
    onChange(next);
  }

  function removeAt(i) {
    onChange(photos.filter((_, idx) => idx !== i));
  }

  function addBlank() {
    if (photos.length >= max) return;
    onChange([...photos, ""]);
  }

  return (
    <div>
      <div className="space-y-2.5">
        {photos.map((url, i) => (
          <div key={i} className="flex items-center gap-2.5">
            <div className="w-12 h-12 rounded-xl bg-cream border border-forest-100 shrink-0 overflow-hidden flex items-center justify-center">
              {url ? (
                <img
                  src={url}
                  alt={`Photo ${i + 1}`}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              ) : (
                <ImageOff size={16} className="text-mute/50" />
              )}
            </div>
            <input
              value={url}
              onChange={(e) => updateAt(i, e.target.value)}
              placeholder="https://... photo URL"
              className="w-full rounded-xl border border-forest-100 bg-cream/60 px-3.5 py-2 text-sm text-ink placeholder:text-mute/60 outline-none focus:ring-2 focus:ring-forest-300 focus:border-forest-300 transition-shadow"
            />
            <button
              type="button"
              onClick={() => removeAt(i)}
              className="w-8 h-8 rounded-full bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-100 shrink-0"
              aria-label="Remove photo"
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>

      {photos.length < max && (
        <button
          type="button"
          onClick={addBlank}
          className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-forest-600 hover:text-forest-700"
        >
          <ImagePlus size={16} />
          Add photo URL
        </button>
      )}
      <p className="text-xs text-mute mt-2">
        Paste an image link — up to {max} photos, same as the app's upload step.
      </p>
    </div>
  );
}
