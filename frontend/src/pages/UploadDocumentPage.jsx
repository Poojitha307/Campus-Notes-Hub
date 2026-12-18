import { useState } from "react";
import { toast } from "react-toastify";
import api from "../services/api";

const initialForm = {
  title: "",
  subject: "",
  department: "",
  semester: "",
  description: "",
};

const UploadDocumentPage = () => {
  const [formData, setFormData] = useState(initialForm);
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!file) {
      toast.error("Please select a file before uploading");
      return;
    }

    const payload = new FormData();
    Object.entries(formData).forEach(([key, value]) => payload.append(key, value));
    payload.append("file", file);

    setLoading(true);
    try {
      await api.post("/docs/upload", payload, {
        headers: { "Content-Type": "multipart/form-data" },
        onUploadProgress: (eventData) => {
          const percent = Math.round((eventData.loaded * 100) / eventData.total);
          setProgress(percent);
        },
      });
      setFormData(initialForm);
      setFile(null);
      setProgress(0);
      toast.success("Document uploaded successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-3xl glass-card rounded-[2rem] p-8">
      <h1 className="font-display text-4xl text-white">Upload Document</h1>
      <p className="mt-2 text-slate-300">
        Add clean metadata so other students can discover the material easily.
      </p>

      <form className="mt-8 grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={formData.title}
          onChange={(event) => setFormData({ ...formData, title: event.target.value })}
          className="rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 outline-none transition focus:border-sky-400"
          required
        />
        <input
          type="text"
          placeholder="Subject"
          value={formData.subject}
          onChange={(event) => setFormData({ ...formData, subject: event.target.value })}
          className="rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 outline-none transition focus:border-sky-400"
          required
        />
        <input
          type="text"
          placeholder="Department"
          value={formData.department}
          onChange={(event) => setFormData({ ...formData, department: event.target.value })}
          className="rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 outline-none transition focus:border-sky-400"
          required
        />
        <input
          type="text"
          placeholder="Semester"
          value={formData.semester}
          onChange={(event) => setFormData({ ...formData, semester: event.target.value })}
          className="rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 outline-none transition focus:border-sky-400"
          required
        />
        <textarea
          placeholder="Description"
          value={formData.description}
          onChange={(event) => setFormData({ ...formData, description: event.target.value })}
          className="md:col-span-2 min-h-32 rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 outline-none transition focus:border-sky-400"
        />
        <div className="md:col-span-2 space-y-3">
          <label className="block text-sm text-slate-300">
            Accepted formats: PDF, DOC, DOCX, PNG, JPG, JPEG, WEBP
          </label>
          <input
            type="file"
            accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.webp"
            onChange={(event) => setFile(event.target.files[0])}
            className="w-full rounded-2xl border border-dashed border-white/15 bg-slate-900/60 px-4 py-4 text-sm"
            required
          />
          {file && (
            <p className="text-sm text-sky-200">
              Selected file: {file.name} ({Math.ceil(file.size / 1024)} KB)
            </p>
          )}
        </div>

        {loading && (
          <div className="md:col-span-2">
            <div className="h-3 rounded-full bg-white/10">
              <div
                className="h-3 rounded-full bg-sky-400 transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-2 text-sm text-slate-300">Upload progress: {progress}%</p>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="md:col-span-2 rounded-2xl bg-sky-400 px-4 py-3 font-semibold text-slate-950 transition hover:bg-sky-300 disabled:opacity-70"
        >
          {loading ? "Uploading..." : "Upload Document"}
        </button>
      </form>
    </section>
  );
};

export default UploadDocumentPage;
