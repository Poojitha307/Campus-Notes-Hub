import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import api, { fileBaseUrl } from "../services/api";

const DocumentDetailsPage = () => {
  const { id } = useParams();
  const [document, setDocument] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDocument = async () => {
      try {
        const { data } = await api.get(`/docs/${id}`);
        setDocument(data);
      } catch (error) {
        toast.error("Unable to load document details");
      } finally {
        setLoading(false);
      }
    };

    fetchDocument();
  }, [id]);

  if (loading) {
    return <div className="glass-card rounded-3xl p-10 text-center text-slate-300">Loading...</div>;
  }

  if (!document) {
    return <div className="glass-card rounded-3xl p-10 text-center text-slate-300">Document not found.</div>;
  }

  const previewUrl = `${fileBaseUrl}${document.fileUrl}`;

  return (
    <section className="grid gap-8 lg:grid-cols-[1fr_320px]">
      <div className="glass-card rounded-[2rem] p-8">
        <p className="text-sm uppercase tracking-[0.35em] text-sky-300">{document.department}</p>
        <h1 className="mt-3 font-display text-5xl text-white">{document.title}</h1>
        <p className="mt-6 text-slate-300">{document.description || "No description available."}</p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl bg-white/5 p-4">
            <p className="text-sm text-slate-400">Subject</p>
            <p className="mt-1 text-white">{document.subject}</p>
          </div>
          <div className="rounded-3xl bg-white/5 p-4">
            <p className="text-sm text-slate-400">Semester</p>
            <p className="mt-1 text-white">{document.semester}</p>
          </div>
          <div className="rounded-3xl bg-white/5 p-4">
            <p className="text-sm text-slate-400">Uploaded by</p>
            <p className="mt-1 text-white">{document.uploadedBy?.name}</p>
          </div>
          <div className="rounded-3xl bg-white/5 p-4">
            <p className="text-sm text-slate-400">File type</p>
            <p className="mt-1 text-white">{document.fileMimeType}</p>
          </div>
        </div>
      </div>

      <aside className="glass-card rounded-[2rem] p-6">
        <h2 className="text-2xl font-semibold text-white">Actions</h2>
        <div className="mt-5 space-y-3">
          <a
            href={previewUrl}
            target="_blank"
            rel="noreferrer"
            className="block rounded-2xl bg-sky-400 px-4 py-3 text-center font-semibold text-slate-950 transition hover:bg-sky-300"
          >
            Preview File
          </a>
          <a
            href={previewUrl}
            download={document.originalFileName}
            className="block rounded-2xl border border-white/10 px-4 py-3 text-center font-semibold text-white transition hover:bg-white/10"
          >
            Download File
          </a>
        </div>
      </aside>
    </section>
  );
};

export default DocumentDetailsPage;
