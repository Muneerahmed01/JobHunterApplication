import { useEffect, useMemo, useState } from "react";
import { Plus, Pencil, Trash2, Search, X } from "lucide-react";
import api from "../api/axios";

const STATUS_OPTIONS = ["Applied", "Interview", "Offer", "Rejected"];

const EMPTY_FORM = {
  company: "",
  role: "",
  status: "Applied",
  location: "",
  notes: "",
};

const getCompany = (job) => job?.companyName || job?.company || "";
const getRole = (job) => job?.roleTitle || job?.role || "";

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadJobs = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/jobs");
      const list = Array.isArray(res.data)
        ? res.data
        : res.data?.jobs || res.data?.data || [];
      setJobs(Array.isArray(list) ? list : []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load applications.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJobs();
  }, []);

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesStatus =
        statusFilter === "All" ||
        (job.status || "").toLowerCase() === statusFilter.toLowerCase();
      const q = search.trim().toLowerCase();
      const matchesQuery =
        !q ||
        getCompany(job).toLowerCase().includes(q) ||
        getRole(job).toLowerCase().includes(q) ||
        (job.location || "").toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [jobs, search, statusFilter]);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (job) => {
    setEditingId(job._id || job.id);
    setForm({
      company: getCompany(job),
      role: getRole(job),
      status: job.status || "Applied",
      location: job.location || "",
      notes: job.notes || "",
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const companyTrimmed = form.company.trim();
    const roleTrimmed = form.role.trim();

    if (!companyTrimmed || !roleTrimmed) {
      setError("Company and Role are both required.");
      return;
    }

    const payload = {
      companyName: companyTrimmed,
      roleTitle: roleTrimmed,
      company: companyTrimmed,
      role: roleTrimmed,
      status: form.status || "Applied",
      location: form.location.trim(),
      notes: form.notes.trim(),
    };

    setSaving(true);
    setError("");
    try {
      if (editingId) {
        await api.put(`/jobs/${editingId}`, payload);
      } else {
        await api.post("/jobs", payload);
      }
      setModalOpen(false);
      await loadJobs();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save application.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/jobs/${id}`);
      setJobs((prev) => prev.filter((j) => (j._id || j.id) !== id));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete application.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Job Applications</h1>
          <p className="text-sm text-slate-400">
            Add, update, filter, and manage your job applications.
          </p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-sm font-medium px-4 py-2 rounded-lg"
        >
          <Plus className="w-4 h-4" />
          Add Application
        </button>
      </div>

      {error && (
        <div className="bg-red-500/15 border border-red-500/40 text-red-300 text-sm rounded-lg p-3">
          {error}
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by company, role, or location..."
            className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:border-blue-500"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
        >
          <option value="All">All Statuses</option>
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="border-b border-slate-800 text-slate-400 text-xs uppercase">
            <tr>
              <th className="px-4 py-3">Company</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Location</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {loading ? (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-slate-400">
                  Loading...
                </td>
              </tr>
            ) : filteredJobs.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-slate-400">
                  No applications found.
                </td>
              </tr>
            ) : (
              filteredJobs.map((job) => {
                const id = job._id || job.id;
                return (
                  <tr key={id} className="hover:bg-slate-800/40">
                    <td className="px-4 py-3 font-medium">{getCompany(job)}</td>
                    <td className="px-4 py-3 text-slate-300">{getRole(job)}</td>
                    <td className="px-4 py-3">
                      <span className="px-2.5 py-1 rounded-full text-xs bg-slate-800 text-blue-300">
                        {job.status || "Applied"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-400">
                      {job.location || "—"}
                    </td>
                    <td className="px-4 py-3 text-right space-x-2">
                      <button
                        onClick={() => openEdit(job)}
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700"
                        title="Edit"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(id)}
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-red-600/80"
                        title="Failed to delete application."
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
          <form
            onSubmit={handleSave}
            className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">
                {editingId ? "Edit Application" : "Add Application"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-1">
              <label className="text-xs text-slate-400">Company</label>
              <input
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm"
                placeholder="e.g. Zynvex Solutions"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-slate-400">Role</label>
              <input
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm"
                placeholder="e.g. MERN Stack Intern"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs text-slate-400">Status</label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm"
                >
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs text-slate-400">Location</label>
                <input
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm"
                  placeholder="Remote / Karachi"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs text-slate-400">Notes</label>
              <textarea
                rows={3}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm"
                placeholder="Interview date, recruiter contact, etc."
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded-lg text-sm bg-slate-800 hover:bg-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-4 py-2 rounded-lg text-sm bg-blue-600 hover:bg-blue-500 disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}