import { Link } from "react-router-dom";
import { fileBaseUrl } from "../services/api";

const formatDate = (value) =>
  new Date(value).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

const DocumentCard = ({ document, onDelete, canDelete = false }) => {
  const previewUrl = `${fileBaseUrl}${document.fileUrl}`;

  return (
    <article className="glass-card flex h-full flex-col rounded-3xl p-5 shadow-glow">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-sky-300">{document.department}</p>
          <h3 className="mt-2 text-xl font-semibold text-white">{document.title}</h3>
        </div>
        <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-300">
          Sem {document.semester}
        </span>
      </div>

      <p className="mb-4 text-sm text-slate-300">{document.description || "No description added."}</p>

      <div className="mb-5 flex flex-wrap gap-2 text-xs">
        <span className="rounded-full bg-sky-400/15 px-3 py-1 text-sky-200">{document.subject}</span>
        <span className="rounded-full bg-orange-400/15 px-3 py-1 text-orange-200">
          {document.fileMimeType.split("/").pop()}
        </span>
      </div>

      <div className="mt-auto space-y-4">
        <div className="text-xs text-slate-400">
          <p>Uploaded by {document.uploadedBy?.name || "Unknown user"}</p>
          <p>{formatDate(document.uploadDate || document.createdAt)}</p>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={previewUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-sky-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
          >
            Preview
          </a>
          <a
            href={previewUrl}
            download={document.originalFileName}
            className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10"
          >
            Download
          </a>
          <Link
            to={`/documents/${document._id}`}
            className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10"
          >
            Details
          </Link>
          {canDelete && (
            <button
              type="button"
              onClick={() => onDelete(document._id)}
              className="rounded-full bg-rose-500/90 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-400"
            >
              Delete
            </button>
          )}
        </div>
      </div>
    </article>
  );
};

export default DocumentCard;
