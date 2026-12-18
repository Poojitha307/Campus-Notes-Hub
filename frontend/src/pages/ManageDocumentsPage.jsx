import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import DocumentCard from "../components/DocumentCard";
import api from "../services/api";

const ManageDocumentsPage = () => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDocuments = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/docs", { params: { limit: 100 } });
      setDocuments(data.documents);
    } catch (error) {
      toast.error("Unable to fetch documents");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  const handleDelete = async (documentId) => {
    try {
      await api.delete(`/docs/${documentId}`);
      toast.success("Document deleted");
      fetchDocuments();
    } catch (error) {
      toast.error(error.response?.data?.message || "Delete failed");
    }
  };

  return (
    <section className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.35em] text-sky-300">Admin</p>
        <h1 className="mt-3 font-display text-5xl text-white">Manage Documents</h1>
      </div>

      {loading ? (
        <div className="glass-card rounded-3xl p-10 text-center text-slate-300">
          Loading documents...
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {documents.map((document) => (
            <DocumentCard
              key={document._id}
              document={document}
              canDelete
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default ManageDocumentsPage;
