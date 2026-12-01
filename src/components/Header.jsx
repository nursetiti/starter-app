export default function Header({ onSettings }) {
  return (
    <header className="topbar">
      <div className="brand">
        <span className="brand-mark">✓</span>
        <span>Plasma</span>
      </div>
      <nav className="nav" aria-label="Main navigation">
        <button className="active" type="button">Tasks</button>
        <button type="button" onClick={onSettings}>Details &amp; Settings</button>
      </nav>
    </header>
  );
}
