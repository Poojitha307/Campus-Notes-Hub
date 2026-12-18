import { Link } from "react-router-dom";

const HomePage = () => (
  <section className="space-y-10">
    <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
      <div className="space-y-6">
        <p className="text-sm uppercase tracking-[0.35em] text-sky-300">Study Smarter Together</p>
        <h1 className="max-w-3xl font-display text-5xl leading-tight text-white sm:text-6xl">
          One place for class notes, past papers, and exam-ready study material.
        </h1>
        <p className="max-w-2xl text-lg text-slate-300">
          Campus Notes Hub helps students upload, discover, and manage academic resources by
          subject, department, and semester with secure access and simple sharing.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link
            to="/documents"
            className="rounded-full bg-sky-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-sky-300"
          >
            Explore Documents
          </Link>
          <Link
            to="/register"
            className="rounded-full border border-white/10 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
          >
            Join Now
          </Link>
        </div>
      </div>

      <div className="glass-card rounded-[2rem] p-6">
        <div className="space-y-4">
          <div className="rounded-3xl bg-sky-400/15 p-4">
            <p className="text-sm text-sky-200">Upload notes with subject metadata and semester tags.</p>
          </div>
          <div className="rounded-3xl bg-orange-400/15 p-4">
            <p className="text-sm text-orange-100">
              Search and filter materials quickly without digging through random folders.
            </p>
          </div>
          <div className="rounded-3xl bg-emerald-400/15 p-4">
            <p className="text-sm text-emerald-100">
              Admins can remove inappropriate content and manage the user directory.
            </p>
          </div>
        </div>
      </div>
    </div>

    <div className="grid gap-6 md:grid-cols-3">
      {[
        {
          title: "Structured uploads",
          text: "Attach PDFs, Word docs, or images with meaningful academic metadata.",
        },
        {
          title: "Easy discovery",
          text: "Search by title, browse by department, and narrow results by subject or semester.",
        },
        {
          title: "Role-based control",
          text: "Students manage their content while admins maintain a safe, useful repository.",
        },
      ].map((feature) => (
        <article key={feature.title} className="glass-card rounded-3xl p-6">
          <h2 className="text-xl font-semibold text-white">{feature.title}</h2>
          <p className="mt-3 text-slate-300">{feature.text}</p>
        </article>
      ))}
    </div>
  </section>
);

export default HomePage;
