import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import DocumentCard from "../components/DocumentCard";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const MyUploadsPage = () => {
  const { user } = useAuth();
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMyUploads = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/docs", {
        params: { uploadedBy: user.id, limit: 50 },
      });
      setDocuments(data.documents);
    } catch (error) {
      toast.error("Unable to fetch your uploads");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.id) {
      fetchMyUploads();
    }
  }, [user?.id]);

  const handleDelete = async (documentId) => {
    try {
      await api.delete(`/docs/${documentId}`);
      toast.success("Upload deleted");
      fetchMyUploads();
    } catch (error) {
      toast.error(error.response?.data?.message || "Delete failed");
    }
  };

  return (
    <section className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.35em] text-sky-300">My Uploads</p>
        <h1 className="mt-3 font-display text-5xl text-white">Your shared documents</h1>
      </div>

      {loading ? (
        <div className="glass-card rounded-3xl p-10 text-center text-slate-300">Loading...</div>
      ) : documents.length === 0 ? (
        <div className="glass-card rounded-3xl p-10 text-center text-slate-300">
          You have not uploaded any documents yet.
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

export default MyUploadsPage;
