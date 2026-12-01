const FILTERS = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "completed", label: "Completed" },
];

export default function TaskFilters({ current, onChange }) {
  return (
    <div className="filters" aria-label="Filter tasks">
      {FILTERS.map((f) => (
        <button
          key={f.value}
          type="button"
          className={`filter${current === f.value ? " active" : ""}`}
          onClick={() => onChange(f.value)}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
