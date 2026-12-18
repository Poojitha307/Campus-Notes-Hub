const SearchFilters = ({
  filters,
  selectedSubject,
  selectedDepartment,
  search,
  onChange,
  onReset,
}) => (
  <div className="glass-card rounded-3xl p-5">
    <div className="grid gap-4 md:grid-cols-4">
      <input
        type="text"
        placeholder="Search by title, subject, department..."
        value={search}
        onChange={(event) => onChange("search", event.target.value)}
        className="rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-sm outline-none ring-0 transition focus:border-sky-400"
      />
      <select
        value={selectedSubject}
        onChange={(event) => onChange("subject", event.target.value)}
        className="rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-sm outline-none transition focus:border-sky-400"
      >
        <option value="">All subjects</option>
        {filters.subjects?.map((subject) => (
          <option key={subject} value={subject}>
            {subject}
          </option>
        ))}
      </select>
      <select
        value={selectedDepartment}
        onChange={(event) => onChange("department", event.target.value)}
        className="rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-sm outline-none transition focus:border-sky-400"
      >
        <option value="">All departments</option>
        {filters.departments?.map((department) => (
          <option key={department} value={department}>
            {department}
          </option>
        ))}
      </select>
      <button
        type="button"
        onClick={onReset}
        className="rounded-2xl bg-orange-400 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-orange-300"
      >
        Reset Filters
      </button>
    </div>
  </div>
);

export default SearchFilters;
