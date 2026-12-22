function Header() {
  // =========================
  // 1. RENDER / UI
  // =========================

  // Fester Kopfbereich unseres Blankie-Forts
  // Bleibt unabhängig vom Zustand der Sidebar sichtbar
  return (
    <header className="app-header kat-cluster">
      <img
        className="kat-icon"
        src={`${import.meta.env.BASE_URL}styles/CUTE_COZY/decorations/accent.svg`}
        alt=""
        width={24}
        height={24}
      />
      <h2>KATUARY</h2>
    </header>
  );
}

// Komponente für andere Dateien verfügbar machen
export default Header;
