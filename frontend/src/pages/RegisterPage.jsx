import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const RegisterPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post("/auth/register", formData);
      login(data);
      toast.success("Account created successfully");
      navigate("/dashboard");
    } catch (error) {
      const message =
        error.response?.data?.message ||
        (error.request
          ? "Cannot reach the backend. Make sure the API is running on port 5001 and restart the frontend after any .env changes."
          : "Registration failed");
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md glass-card rounded-[2rem] p-8">
      <h1 className="font-display text-4xl text-white">Create Account</h1>
      <p className="mt-2 text-slate-300">Start uploading and sharing notes with your campus.</p>

      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Full name"
          value={formData.name}
          onChange={(event) => setFormData({ ...formData, name: event.target.value })}
          className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 outline-none transition focus:border-sky-400"
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(event) => setFormData({ ...formData, email: event.target.value })}
          className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 outline-none transition focus:border-sky-400"
          required
        />
        <input
          type="password"
          placeholder="Password"
          minLength="6"
          value={formData.password}
          onChange={(event) => setFormData({ ...formData, password: event.target.value })}
          className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 outline-none transition focus:border-sky-400"
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-2xl bg-sky-400 px-4 py-3 font-semibold text-slate-950 transition hover:bg-sky-300 disabled:opacity-70"
        >
          {loading ? "Creating..." : "Register"}
        </button>
      </form>

      <p className="mt-6 text-sm text-slate-300">
        Already have an account?{" "}
        <Link to="/login" className="text-sky-300 hover:text-sky-200">
          Login here
        </Link>
      </p>
    </div>
  );
};

export default RegisterPage;
