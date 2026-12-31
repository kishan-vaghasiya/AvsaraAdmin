import { useEffect, useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Plus, Search, MapPin, Phone, Calendar, Megaphone, BadgeCheck } from "lucide-react";
import ListingCard from "../components/ListingCard";
import Modal from "../components/Modal";
import ConfirmDialog from "../components/ConfirmDialog";
import EmptyState from "../components/EmptyState";
import FormField, { inputClass } from "../components/FormField";
import PhotoUrlList from "../components/PhotoUrlList";
import { listMarketCategories } from "../services/marketCategoryService";
import {
  listMarketListings,
  createMarketListing,
  updateMarketListingStatus,
  deleteMarketListing,
} from "../services/marketListingService";

const groups = ["All", "Livestock", "Animals", "Crops", "Machinery", "Irrigation", "Tools", "Vehicles"];
const statuses = ["All", "active", "pending", "rejected"];
const statusLabels = { All: "All", active: "Active", pending: "Pending", rejected: "Rejected" };

const emptyForm = {
  title: "",
  categoryId: "",
  price: "",
  year: "",
  location: "",
  phone: "",
  description: "",
  condition: "Used",
  verified: false,
  status: "active",
  images: [],
};

// API returns a nested `category`; this page's UI was built against a flat
// `categoryId` + separately-looked-up category object, so we keep both.
function normalize(l) {
  return {
    id: l._id,
    title: l.title,
    categoryId: l.category?._id || l.category,
    categoryIcon: l.category?.icon,
    categoryNameEn: l.category?.nameEn,
    categoryGroup: l.category?.group,
    price: l.price,
    year: l.year || "",
    location: l.location || "",
    phone: l.phone || "",
    description: l.description || "",
    condition: l.condition,
    verified: !!l.verified,
    status: l.status,
    postedBy: l.postedBy,
    images: l.photos || [],
    postedAt: l.createdAt,
  };
}

export default function MarketListings() {
  const [listings, setListings] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [activeGroup, setActiveGroup] = useState("All");
  const [activeStatus, setActiveStatus] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState(null);

  useEffect(() => {
    listMarketCategories()
      .then((cats) => setCategories(cats.map((c) => ({ ...c, id: c._id }))))
      .catch(() => {});
  }, []);

  async function fetchListings(nextPage = 1, append = false) {
    setLoading(true);
    setError("");
    try {
      const res = await listMarketListings({
        page: nextPage,
        limit: 12,
        status: activeStatus === "All" ? undefined : activeStatus,
        search: query || undefined,
      });
      let data = res.data.map(normalize);
      // The backend doesn't filter by group directly on the admin list
      // endpoint, so apply that one filter client-side.
      if (activeGroup !== "All") data = data.filter((l) => l.categoryGroup === activeGroup);
      setListings((prev) => (append ? [...prev, ...data] : data));
      setPagination(res.pagination);
      setPage(nextPage);
    } catch (err) {
      setError(err.message || "Could not load market ads");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const t = setTimeout(() => fetchListings(1, false), 250);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, activeGroup, activeStatus]);

  const filtered = listings;
  const categoryById = useMemo(() => Object.fromEntries(categories.map((c) => [c.id, c])), [categories]);

  function openAdd() {
    setEditing(null);
    setForm({ ...emptyForm, categoryId: categories[0]?.id || "" });
    setModalOpen(true);
  }

  function openEdit(listing) {
    setEditing(listing);
    setForm({ ...listing, price: String(listing.price), images: listing.images || [] });
    setModalOpen(true);
  }

  async function handleSave(e) {
    e.preventDefault();
    if (!form.title || !form.price || !form.location || !form.phone || !form.categoryId) return;

    try {
      if (editing) {
        await updateMarketListingStatus(editing.id, { status: form.status, verified: form.verified });
      } else {
        await createMarketListing({
          title: form.title,
          category: form.categoryId,
          price: Number(form.price) || 0,
          year: form.year,
          location: form.location,
          phone: form.phone,
          description: form.description,
          condition: form.condition,
          verified: form.verified,
          status: form.status,
          images: form.images,
        });
      }
      setModalOpen(false);
      fetchListings(1, false);
    } catch (err) {
      setError(err.message || "Could not save advertisement");
    }
  }

  async function handleDeleteConfirmed() {
    const target = deleteTarget;
    setDeleteTarget(null);
    try {
      await deleteMarketListing(target.id);
      setListings((prev) => prev.filter((l) => l.id !== target.id));
    } catch (err) {
      setError(err.message || "Could not delete advertisement");
    }
  }

  async function handleApprove(listing) {
    setListings((prev) => prev.map((l) => (l.id === listing.id ? { ...l, status: "active", verified: true } : l)));
    try {
      await updateMarketListingStatus(listing.id, { status: "active", verified: true });
    } catch (err) {
      setError(err.message || "Could not approve advertisement");
      fetchListings(1, false);
    }
  }

  return (
    <div>
      <div className="bg-marigold-light/20 border border-marigold/30 rounded-2xl px-4 py-3 mb-6 flex items-start gap-2.5">
        <Megaphone size={17} className="text-marigold-deep mt-0.5 shrink-0" />
        <p className="text-sm text-ink/80">
          Ads added here go straight into <span className="font-semibold">Khedut Bazar → Market</span>{" "}
          in the app, exactly like a farmer's own advertisement.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between mb-5">
        <div className="relative w-full sm:w-72">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-mute" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search ads or locations..."
            className={`${inputClass} pl-11 bg-white`}
          />
        </div>
        <button
          onClick={openAdd}
          className="inline-flex items-center gap-2 bg-forest-gradient text-white font-semibold rounded-xl px-5 py-2.5 shadow-soft hover:shadow-card transition-shadow shrink-0"
        >
          <Plus size={17} />
          Add advertisement
        </button>
      </div>

      <div className="flex items-center gap-2 mb-3 overflow-x-auto pb-1">
        {groups.map((g) => (
          <button
            key={g}
            onClick={() => setActiveGroup(g)}
            className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${
              activeGroup === g
                ? "bg-forest-500 text-white shadow-soft"
                : "bg-white text-ink border border-forest-100 hover:bg-forest-50"
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2 mb-6">
        {statuses.map((s) => (
          <button
            key={s}
            onClick={() => setActiveStatus(s)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide whitespace-nowrap transition-colors ${
              activeStatus === s
                ? "bg-ink text-white"
                : "bg-white text-mute border border-forest-100 hover:bg-cream"
            }`}
          >
            {statusLabels[s]}
          </button>
        ))}
      </div>

      {error && (
        <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-2.5">
          {error}
        </div>
      )}

      {loading && listings.length === 0 ? (
        <div className="bg-white rounded-3xl border border-forest-50">
          <EmptyState icon="⏳" title="Loading advertisements..." subtitle="" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-3xl border border-forest-50">
          <EmptyState
            icon="📣"
            title="No advertisements found"
            subtitle="Try a different filter, or post a new advertisement."
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <AnimatePresence>
            {filtered.map((listing) => {
              const cat = categoryById[listing.categoryId];
              return (
                <ListingCard
                  key={listing.id}
                  image={listing.images?.[0]}
                  verified={listing.verified}
                  status={listing.status}
                  title={listing.title}
                  subtitle={cat ? `${cat.icon} ${cat.nameEn}` : ""}
                  priceLabel={`₹${listing.price.toLocaleString("en-IN")}`}
                  postedBy={listing.postedBy}
                  meta={[
                    { icon: MapPin, text: listing.location },
                    { icon: Phone, text: listing.phone },
                    ...(listing.year ? [{ icon: Calendar, text: `Year ${listing.year} · ${listing.condition}` }] : []),
                  ]}
                  onEdit={() => openEdit(listing)}
                  onDelete={() => setDeleteTarget(listing)}
                  onApprove={() => handleApprove(listing)}
                />
              );
            })}
          </AnimatePresence>
        </div>
      )}

      {pagination?.hasNextPage && (
        <div className="flex justify-center mt-6">
          <button
            onClick={() => fetchListings(page + 1, true)}
            disabled={loading}
            className="px-5 py-2.5 rounded-xl border border-forest-100 bg-white text-sm font-semibold text-ink hover:bg-cream disabled:opacity-60"
          >
            {loading ? "Loading..." : `Load more (page ${page + 1} of ${pagination.totalPages})`}
          </button>
        </div>
      )}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? "Edit advertisement" : "Add advertisement"}
        subtitle="Shown to farmers in the Market tab"
      >
        <form onSubmit={handleSave}>
          <FormField label="Category">
            <select
              value={form.categoryId}
              onChange={(e) => setForm((f) => ({ ...f, categoryId: e.target.value }))}
              className={inputClass}
            >
              {groups.slice(1).map((g) => (
                <optgroup key={g} label={g}>
                  {categories
                    .filter((c) => c.group === g)
                    .map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.icon} {c.nameEn}
                      </option>
                    ))}
                </optgroup>
              ))}
            </select>
          </FormField>

          <FormField label="Title" required>
            <input
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              placeholder="Enter title here"
              className={inputClass}
            />
          </FormField>

          <div className="grid grid-cols-2 gap-3">
            <FormField label="Price (₹)" required>
              <input
                type="number"
                min="0"
                value={form.price}
                onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                placeholder="85000"
                className={inputClass}
              />
            </FormField>
            <FormField label="Year">
              <input
                value={form.year}
                onChange={(e) => setForm((f) => ({ ...f, year: e.target.value }))}
                placeholder="2021"
                className={inputClass}
              />
            </FormField>
          </div>

          <FormField label="Location" required>
            <input
              value={form.location}
              onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
              placeholder="Ex: Junagadh, Gujarat"
              className={inputClass}
            />
          </FormField>

          <FormField label="Phone number" required>
            <input
              value={form.phone}
              onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
              placeholder="98765 43210"
              className={inputClass}
            />
          </FormField>

          <FormField label="Description (Optional)">
            <textarea
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              placeholder="More information about your advertisement..."
              rows={3}
              className={inputClass}
            />
          </FormField>

          <FormField label="Condition">
            <div className="grid grid-cols-2 gap-2">
              {["New", "Used"].map((c) => (
                <button
                  type="button"
                  key={c}
                  onClick={() => setForm((f) => ({ ...f, condition: c }))}
                  className={`rounded-xl border py-2.5 text-sm font-semibold transition-colors ${
                    form.condition === c
                      ? "border-forest-500 bg-forest-50 text-forest-700"
                      : "border-forest-100 text-ink hover:bg-cream"
                  }`}
                >
                  {c === "New" ? "✦ New" : "◎ Used"}
                </button>
              ))}
            </div>
          </FormField>

          <FormField label="Photos">
            <PhotoUrlList
              photos={form.images}
              onChange={(images) => setForm((f) => ({ ...f, images }))}
              max={4}
            />
          </FormField>

          <FormField label="Status">
            <select
              value={form.status}
              onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}
              className={inputClass}
            >
              <option value="active">Active — visible in app</option>
              <option value="pending">Pending review</option>
              <option value="rejected">Rejected</option>
            </select>
          </FormField>

          <div className="flex items-center justify-between bg-cream/60 rounded-xl px-4 py-3 mb-5 mt-1">
            <div className="flex items-center gap-2">
              <BadgeCheck size={16} className="text-forest-600" />
              <div>
                <p className="text-sm font-semibold text-ink">Verified listing</p>
                <p className="text-xs text-mute">Shows a "Verified" badge on the card</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setForm((f) => ({ ...f, verified: !f.verified }))}
              className={`relative w-12 h-7 rounded-full transition-colors shrink-0 ${
                form.verified ? "bg-forest-500" : "bg-forest-100"
              }`}
            >
              <span
                className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow-md transition-all ${
                  form.verified ? "left-6" : "left-1"
                }`}
              />
            </button>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="flex-1 rounded-xl border border-forest-100 py-2.5 text-sm font-semibold text-ink hover:bg-cream"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 rounded-xl bg-forest-gradient py-2.5 text-sm font-semibold text-white shadow-soft"
            >
              {editing ? "Save changes" : "Publish to app"}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete this advertisement?"
        message={
          deleteTarget
            ? `"${deleteTarget.title}" will be removed from the Market tab. This can't be undone.`
            : ""
        }
        onConfirm={handleDeleteConfirmed}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
