export default function Stats({ tasks }) {
  const completed = tasks.filter((t) => t.done).length;
  const pending = tasks.length - completed;

  return (
    <div className="stats" aria-live="polite">
      <span className="stat"><i className="dot" /> Total <strong>{tasks.length}</strong></span>
      <span className="stat"><i className="dot green" /> Completed <strong>{completed}</strong></span>
      <span className="stat"><i className="dot grey" /> Pending <strong>{pending}</strong></span>
    </div>
  );
}
