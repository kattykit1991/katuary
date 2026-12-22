import { useState, useEffect } from "react";

// =========================
// NAVIGATION ITEMS
// =========================

// Alle Navigationspunkte an einem Ort sammeln
// Emojis sind Platzhalter für unsere späteren CUTE_COZY-Icons
const navigationItems = [
  { id: "home", icon: "🏠", label: "Home" },
  { id: "calendar", icon: "📅", label: "Kalender" },
  { id: "tasks", icon: "✅", label: "Aufgaben" },
  { id: "notes", icon: "📝", label: "Notizen" },
  { id: "dingsies", icon: "💡", label: "Dingsies" },
  { id: "dev-center", icon: "💻", label: "Dev Center" },
  { id: "creative", icon: "🎨", label: "Kreativatelier" },
  { id: "eava", icon: "✨", label: "EAvA" },
  { id: "website-studio", icon: "🌐", label: "Website Studio" },
  { id: "private-vault", icon: "🔒", label: "Private Vault" },
  { id: "settings", icon: "⚙️", label: "Einstellungen" },
];

// =========================
// SIDEBAR PROPS
// =========================

// Legt fest, welche Informationen die Sidebar von App bekommt
interface SidebarProps {
  activePage: string;
  onPageChange: (page: string) => void;
}

function Sidebar({ activePage, onPageChange }: SidebarProps) {
  // =========================
  // 1. STATES
  // =========================

  // Merkt sich, ob die Sidebar ausgeklappt ist
  // Beim App-Start den zuletzt gespeicherten Zustand laden
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
    const savedState = localStorage.getItem("katuary-sidebar-open");

    // Noch nichts gespeichert? Sidebar standardmäßig ausklappen
    return savedState === null ? true : savedState === "true";
  });

  // =========================
  // 2. EFFECTS
  // =========================

  // Sidebar-Zustand bei jeder Änderung dauerhaft speichern
  useEffect(() => {
    localStorage.setItem("katuary-sidebar-open", String(isSidebarOpen));
  }, [isSidebarOpen]);

  // =========================
  // 3. FUNCTIONS
  // =========================

  // Sidebar einklappen oder wieder ausklappen
  function toggleSidebar() {
    setIsSidebarOpen((previous) => !previous);
  }

  // =========================
  // 4. RENDER / UI
  // =========================

  // Grundgerüst unserer linken Navigation
  return (
    <aside
      className={
        isSidebarOpen ? "sidebar sidebar-open" : "sidebar sidebar-closed"
      }
    >
      {/* Sidebar-Zustand per Klick umdrehen */}
      <button
        onClick={toggleSidebar}
        aria-expanded={isSidebarOpen}
        aria-label={isSidebarOpen ? "Einklappen" : "Ausklappen"}
      >
        {isSidebarOpen ? "◀" : "▶"}
      </button>
      {/* Navigation aus unseren Navigationsdaten erstellen */}
      <nav aria-label="Hauptnavigation">
        {navigationItems.map((item) => (
          <button
            key={item.id}
            aria-label={item.label}
            onClick={() => onPageChange(item.id)}
            className={activePage === item.id ? "nav-active" : ""}
          >
            <span aria-hidden="true">{item.icon}</span>
            <span className="sidebar-label">{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}

// Komponente für andere Dateien verfügbar machen
export default Sidebar;
