import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", formData);
      login(data);
      toast.success("Welcome back!");
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md glass-card rounded-[2rem] p-8">
      <h1 className="font-display text-4xl text-white">Login</h1>
      <p className="mt-2 text-slate-300">Access your dashboard and manage your study resources.</p>

      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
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
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      <p className="mt-6 text-sm text-slate-300">
        Don&apos;t have an account?{" "}
        <Link to="/register" className="text-sky-300 hover:text-sky-200">
          Register here
        </Link>
      </p>
    </div>
  );
};

export default LoginPage;
