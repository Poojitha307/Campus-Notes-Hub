import { useAuth } from "../context/AuthContext";

const ProfilePage = () => {
  const { user } = useAuth();

  return (
    <section className="mx-auto max-w-2xl glass-card rounded-[2rem] p-8">
      <p className="text-sm uppercase tracking-[0.35em] text-sky-300">Profile</p>
      <h1 className="mt-3 font-display text-5xl text-white">{user?.name}</h1>
      <div className="mt-8 grid gap-4">
        <div className="rounded-3xl bg-white/5 p-4">
          <p className="text-sm text-slate-400">Email</p>
          <p className="mt-1 text-white">{user?.email}</p>
        </div>
        <div className="rounded-3xl bg-white/5 p-4">
          <p className="text-sm text-slate-400">Role</p>
          <p className="mt-1 capitalize text-white">{user?.role}</p>
        </div>
        <div className="rounded-3xl bg-white/5 p-4">
          <p className="text-sm text-slate-400">Joined</p>
          <p className="mt-1 text-white">
            {user?.createdAt ? new Date(user.createdAt).toLocaleDateString("en-IN") : "N/A"}
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProfilePage;
