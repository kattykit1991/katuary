import { useState, useEffect } from "react";

// =========================
// NAVIGATION ITEMS
// =========================

// Alle Navigationspunkte an einem Ort sammeln
// Die kleinen Original-SVGs liegen für beide Sidebar-Breiten bereit
const iconPath = `${import.meta.env.BASE_URL}styles/CUTE_COZY/icons/`;

const navigationItems = [
  { id: "home", icon: "home.svg", label: "Home" },
  { id: "calendar", icon: "projects.svg", label: "Kalender" },
  { id: "tasks", icon: "check.svg", label: "Aufgaben" },
  { id: "notes", icon: "file.svg", label: "Notizen" },
  { id: "dingsies", icon: "ideas.svg", label: "Dingsies" },
  { id: "dev-center", icon: "code.svg", label: "Dev Center" },
  { id: "creative", icon: "accent.svg", label: "Kreativatelier" },
  {
    id: "eava",
    icon: "magic-stars.svg",
    iconDirectory: `${import.meta.env.BASE_URL}icons/`, // EAvAs eigener Funkelstern liegt bei KATUARY
    label: "EAvA",
  },
  { id: "website-studio", icon: "external-link.svg", label: "Website Studio" },
  { id: "private-vault", icon: "folder.svg", label: "Private Vault" },
  { id: "settings", icon: "settings.svg", label: "Einstellungen" },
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
        type="button"
        className="sidebar-toggle kat-button kat-button--icon"
        onClick={toggleSidebar}
        aria-expanded={isSidebarOpen}
        aria-label={isSidebarOpen ? "Einklappen" : "Ausklappen"}
      >
        <img
          className="kat-icon kat-icon--sm"
          src={`${iconPath}${isSidebarOpen ? "chevron-left.svg" : "chevron-right.svg"}`}
          alt=""
          width={18}
          height={18}
        />
      </button>
      {/* Navigation aus unseren Navigationsdaten erstellen */}
      <nav className="sidebar-nav kat-menu" aria-label="Hauptnavigation">
        {navigationItems.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-label={item.label}
            aria-current={activePage === item.id ? "page" : undefined}
            title={isSidebarOpen ? undefined : item.label}
            onClick={() => onPageChange(item.id)}
            className={activePage === item.id ? "nav-active" : ""}
          >
            <img
              className="kat-icon"
              src={`${item.iconDirectory ?? iconPath}${item.icon}`}
              alt=""
              width={24}
              height={24}
            />
            <span className="sidebar-label">{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}

// Komponente für andere Dateien verfügbar machen
export default Sidebar;
