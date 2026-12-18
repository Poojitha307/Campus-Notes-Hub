import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const DashboardPage = () => {
  const { user } = useAuth();

  const quickActions = [
    {
      title: "Upload study material",
      description: "Share lecture notes, question papers, and guides with clean metadata.",
      to: "/upload",
    },
    {
      title: "Browse all documents",
      description: "Search across subjects and departments to find what you need fast.",
      to: "/documents",
    },
    {
      title: "Manage my uploads",
      description: "Review and delete your existing contributions from one place.",
      to: "/my-uploads",
    },
  ];

  return (
    <section className="space-y-8">
      <div className="glass-card rounded-[2rem] p-8">
        <p className="text-sm uppercase tracking-[0.35em] text-sky-300">Dashboard</p>
        <h1 className="mt-3 font-display text-5xl text-white">Welcome, {user?.name}</h1>
        <p className="mt-3 max-w-2xl text-slate-300">
          Your role is <span className="font-semibold text-sky-300">{user?.role}</span>. Use the
          shortcuts below to upload documents, browse the latest resources, or manage your content.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {quickActions.map((action) => (
          <Link key={action.title} to={action.to} className="glass-card rounded-3xl p-6 transition hover:-translate-y-1">
            <h2 className="text-2xl font-semibold text-white">{action.title}</h2>
            <p className="mt-3 text-slate-300">{action.description}</p>
          </Link>
        ))}
        <Link
          to="/profile"
          className="glass-card rounded-3xl p-6 transition hover:-translate-y-1"
        >
          <h2 className="text-2xl font-semibold text-white">Profile</h2>
          <p className="mt-3 text-slate-300">
            Review your account details, join date, and role-based access at a glance.
          </p>
        </Link>
      </div>
    </section>
  );
};

export default DashboardPage;
