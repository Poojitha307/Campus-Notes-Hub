import { Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "../components/ProtectedRoute";
import DashboardPage from "../pages/DashboardPage";
import DocumentDetailsPage from "../pages/DocumentDetailsPage";
import HomePage from "../pages/HomePage";
import LoginPage from "../pages/LoginPage";
import ManageDocumentsPage from "../pages/ManageDocumentsPage";
import ManageUsersPage from "../pages/ManageUsersPage";
import MyUploadsPage from "../pages/MyUploadsPage";
import ProfilePage from "../pages/ProfilePage";
import RegisterPage from "../pages/RegisterPage";
import UploadDocumentPage from "../pages/UploadDocumentPage";
import ViewDocumentsPage from "../pages/ViewDocumentsPage";

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/login" element={<LoginPage />} />
    <Route path="/register" element={<RegisterPage />} />
    <Route path="/documents" element={<ViewDocumentsPage />} />
    <Route path="/documents/:id" element={<DocumentDetailsPage />} />

    <Route element={<ProtectedRoute />}>
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/upload" element={<UploadDocumentPage />} />
      <Route path="/my-uploads" element={<MyUploadsPage />} />
      <Route path="/profile" element={<ProfilePage />} />
    </Route>

    <Route element={<ProtectedRoute adminOnly />}>
      <Route path="/admin/users" element={<ManageUsersPage />} />
      <Route path="/admin/documents" element={<ManageDocumentsPage />} />
    </Route>

    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export default AppRoutes;
