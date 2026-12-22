import "./App.css";
import { useState } from "react";
import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";
import Dashboard from "./features/dashboard/Dashboard";
import Calendar from "./features/calendar/Calendar";
import Tasks from "./features/tasks/Tasks";
import Notes from "./features/notes/Notes";
import Dingsies from "./features/dingsies/Dingsies";
import DevCenter from "./features/dev-center/DevCenter";
import Creative from "./features/creative/Creative";
import Eava from "./features/eava/Eava";
import WebsiteStudio from "./features/website-studio/WebsiteStudio";
import PrivateVault from "./features/private-vault/PrivateVault";
import Settings from "./features/settings/Settings";

function App() {
  // =========================
  // 1. STATES
  // =========================

  // Merkt sich, welcher Workspace-Bereich gerade geöffnet ist
  const [activePage, setActivePage] = useState("home");

  // activePage    → aktuell geöffnete Seite
  // setActivePage → Funktion zum Wechseln der Seite
  // "home"        → Dashboard beim App-Start anzeigen

  // =========================
  // 2. RENDER / UI
  // =========================

  return (
    <div className="app-shell kat-ui" data-kat-theme="cozy">
      {/* Fester Kopfbereich unseres Blankie-Forts */}
      <Header />

      <div className="app-layout">
        {/* Aktuelle Seite und Funktion zum Seitenwechsel übergeben */}
        <Sidebar activePage={activePage} onPageChange={setActivePage} />

        {/* Hauptbereich für unsere verschiedenen Workspace-Seiten */}
        <main className="app-content">
          {/* Dashboard anzeigen, wenn Home ausgewählt ist */}
          {activePage === "home" && <Dashboard />}
          {activePage === "calendar" && <Calendar />}
          {activePage === "tasks" && <Tasks />}
          {activePage === "notes" && <Notes />}
          {activePage === "dingsies" && <Dingsies />}
          {activePage === "dev-center" && <DevCenter />}
          {activePage === "creative" && <Creative />}
          {activePage === "eava" && <Eava />}
          {activePage === "website-studio" && <WebsiteStudio />}
          {activePage === "private-vault" && <PrivateVault />}
          {activePage === "settings" && <Settings />}
        </main>
      </div>
    </div>
  );
}

export default App;
