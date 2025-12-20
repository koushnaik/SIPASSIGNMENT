export default function FilterBar({ filter, setFilter }) {
  return (
    <div className="filter-bar">
      {["all", "active", "done"].map(f => (
        <button
          key={f}
          className={filter === f ? "active" : ""}
          onClick={() => setFilter(f)}
        >
          {f.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
