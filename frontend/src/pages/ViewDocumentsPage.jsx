import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import DocumentCard from "../components/DocumentCard";
import Pagination from "../components/Pagination";
import SearchFilters from "../components/SearchFilters";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const ViewDocumentsPage = () => {
  const { user } = useAuth();
  const [documents, setDocuments] = useState([]);
  const [filters, setFilters] = useState({ departments: [], subjects: [] });
  const [recentUploads, setRecentUploads] = useState([]);
  const [queryState, setQueryState] = useState({
    subject: "",
    department: "",
    search: "",
    page: 1,
  });
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1 });
  const [loading, setLoading] = useState(true);

  const fetchDocuments = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/docs", { params: queryState });
      setDocuments(data.documents);
      setFilters(data.filters);
      setPagination(data.pagination);
      setRecentUploads(data.recentUploads);
    } catch (error) {
      toast.error("Unable to load documents");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, [queryState.page, queryState.subject, queryState.department, queryState.search]);

  const handleDelete = async (documentId) => {
    try {
      await api.delete(`/docs/${documentId}`);
      toast.success("Document deleted");
      fetchDocuments();
    } catch (error) {
      toast.error(error.response?.data?.message || "Delete failed");
    }
  };

  const canDelete = (document) =>
    user && (user.role === "admin" || user.id === document.uploadedBy?._id);

  return (
    <section className="space-y-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-sky-300">Document Library</p>
          <h1 className="mt-3 font-display text-5xl text-white">Browse shared materials</h1>
        </div>
        <div className="glass-card rounded-3xl p-5 lg:max-w-sm">
          <p className="text-sm text-slate-300">Recent uploads</p>
          <ul className="mt-3 space-y-2 text-sm text-white">
            {recentUploads.map((item) => (
              <li key={item._id}>
                {item.title} by {item.uploadedBy?.name}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <SearchFilters
        filters={filters}
        selectedSubject={queryState.subject}
        selectedDepartment={queryState.department}
        search={queryState.search}
        onChange={(key, value) => setQueryState((prev) => ({ ...prev, [key]: value, page: 1 }))}
        onReset={() => setQueryState({ subject: "", department: "", search: "", page: 1 })}
      />

      {loading ? (
        <div className="glass-card rounded-3xl p-10 text-center text-slate-300">
          Loading documents...
        </div>
      ) : documents.length === 0 ? (
        <div className="glass-card rounded-3xl p-10 text-center text-slate-300">
          No documents found for the current filters.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {documents.map((document) => (
            <DocumentCard
              key={document._id}
              document={document}
              canDelete={canDelete(document)}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      <Pagination
        page={pagination.page}
        totalPages={pagination.totalPages}
        onPageChange={(page) => setQueryState((prev) => ({ ...prev, page }))}
      />
    </section>
  );
};

export default ViewDocumentsPage;
