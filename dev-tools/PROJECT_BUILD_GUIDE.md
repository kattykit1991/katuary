# 🗺️ PROJECT BUILD GUIDE

<!-- KAT · DEV TOOLS | Vorlagen-Release: v1.0.0 | 2026-11-03 -->

> Meine Bauanleitung vom aktuellen Ziel zum funktionierenden DING™.
> Nicht in Stein gemeißelt: Wenn sich beim Bauen ein besserer Weg zeigt, darf der Bauplan mitwachsen.

**Projekt:** KATUARY — Your Cozy Personal Workspace 👻💜

**Aktueller Fokus:** Das CUTE_COZY-Grundgerüst ist visuell abgenommen. Die interaktive Dingsies-Pinnwand steht. Als Nächstes folgt die lokale Datenhaltung. React-Auffrischung, Kat programmiert selbst.

**Ausgangspunkt:** Die frühere Tür-Übung ist durch das modulare Hauptfenster mit elf erreichbaren Seitengerüsten abgelöst. CUTE_COZY liegt lokal unter `public/styles/CUTE_COZY/`. Die Oberfläche nutzt das lokale Paket.

---

## 🧭 BUILD ROUTE

- [STAGE 01 · Eigenes Fundament](#stage-01--eigenes-fundament)
- [STAGE 02 · Hauptfenster und Sidebar](#stage-02--hauptfenster-und-sidebar)
- [STAGE 03 · Dashboard-Grundstruktur](#stage-03--dashboard-grundstruktur)
- [Interaktive Dingsies-Pinnwand und lokale Datenhaltung](#interaktive-dingsies-pinnwand-und-lokale-datenhaltung)

---

# STAGE 01 · Eigenes Fundament

## 🎯 ZIEL

Das Tauri-Grundgerüst durch erste eigene React-Inhalte ersetzen, bekannte React-Konzepte auffrischen und die modulare Projektstruktur vorbereiten.

## 🔨 BAUEN

- [x] Tauri 2 mit React, TypeScript und Vite starten.
- [x] Demo-Inhalte in `App.tsx` durch eigene Begrüßung ersetzen.
- [x] Mission 02: Tür-State mit `useState`, Setter, ternärem Operator und `onClick` umsetzen.
- [x] Öffnen und Schließen der Tür manuell ausprobieren.
- [x] Dynamische Buttonbeschriftung im Code ergänzen.
- [x] Feature-based Ordnerstruktur festlegen und Ordner per `mkdir -p` anlegen.

#### 🧱 DAFÜR BRAUCHST DU

```tsx
// Zustand merken
const [isOpen, setIsOpen] = useState(false);

// Zustand einmal umdrehen
function toggle() {
  setIsOpen((previous) => !previous);
}
```

`previous` = bisheriger State; `!` = Boolean umdrehen. Beim Klick die Funktion übergeben (`onClick={toggle}`), nicht direkt beim Rendern aufrufen.

## ✅ FERTIG, WENN

- [x] Die eigene Begrüßung erscheint im Desktop-Fenster.
- [x] Der State lässt sich über einen Button ändern und der Statustext reagiert.
- [x] Die bestätigte Ordnerstruktur ist angelegt.

Die Tür ist eine Übung, keine fertige Sidebar. Das CUTE_COZY-Styling wurde nach der funktionalen Grundstruktur in Stage 02 umgesetzt.

---

## 📂 Bestätigte Frontend-Struktur

Die Ordner sind angelegt. Im Baum stehen vorhandene Komponenten und die vereinbarten Beispielnamen für spätere Dateien.

```text
src/
├── components/
│   ├── layout/       # Sidebar.tsx, Sidebar.css, Header.tsx, AppLayout.tsx
│   └── ui/           # Button.tsx, Card.tsx, Modal.tsx
├── features/
│   ├── dashboard/    # Dashboard.tsx, Dashboard.css
│   │   └── widgets/  # WelcomeWidget, CalendarWidget, TasksWidget, QuickCapture
│   ├── calendar/     # Calendar.tsx, Calendar.css, EventForm.tsx, calendar.types.ts
│   ├── tasks/        # Tasks.tsx, TaskItem.tsx
│   ├── notes/        # Notes.tsx
│   ├── dingsies/     # Dingsies.tsx
│   ├── dev-center/   # DevCenter.tsx
│   ├── creative/     # Creative.tsx
│   ├── eava/         # Eava.tsx
│   ├── website-studio/ # WebsiteStudio.tsx
│   ├── private-vault/  # PrivateVault.tsx
│   └── settings/       # Settings.tsx
├── hooks/
├── services/
├── types/
├── utils/
├── App.tsx
├── App.css
└── main.tsx
```

PascalCase für Komponenten, kebab-case für Feature-Ordner. Zusammengehörige Styles, Typen und Bausteine möglichst beim Feature halten; gemeinsame Komponenten und Logik nur bei tatsächlichem Wiederverwendungsbedarf auslagern. Vault-UI im Feature-Ordner ist keine Sicherheitsgrenze: geschützte native Speicherung und Schnittstellen müssen separat abgesichert werden.

KATCOMMENTS™ v0.2: nummerierte Abschnitte bei größeren Dateien, natürliche deutsche Kommentare, kleine Gedankenstützen und technische Spickzettel. Originale Vaelira `style.css` als Primärreferenz, `alchemy.js` ergänzend für Programmlogik.

---

# STAGE 02 · Hauptfenster und Sidebar

## 🎯 ZIEL

Das erste richtige KATUARY-Hauptfenster entwickeln.

Es besteht aus einem Header, einer schmalen ein- und ausklappbaren Sidebar sowie einem zentralen Arbeitsbereich.

## 🔨 BAUEN

### 1 · Grundlayout erstellen

- [x] Eine verständliche Komponentenstruktur für das Hauptfenster überlegen und die Ordner anlegen.
- [x] Mission 03: `src/components/layout/Sidebar.tsx` anlegen und als Komponente aus `App.tsx` verwenden.
- [x] Tür-Übung durch echte Layout- und Sidebar-Logik ersetzen; bewährtes State-Muster übernehmen.
- [x] Header mit KATUARY-Identität erstellen.
- [x] Schmale linke Sidebar als funktionalen Layout-Bereich anlegen.
- [x] Zentralen Arbeitsbereich einrichten.
- [x] Grundlayout zunächst funktional zusammensetzen; Styling in Schritt 4.

#### 🧱 DAFÜR BRAUCHST DU

**Komponenten zusammensetzen**

```tsx
function Container() {
  return (
    <div>
      <Header />
      <Content />
    </div>
  );
}
```

Komponenten können andere Komponenten enthalten. Dadurch müssen Header, Navigation und Arbeitsbereich nicht in einer einzigen riesigen Datei stehen.

### 2 · Sidebar einklappbar machen

- [x] Einen React-State für den Sidebar-Zustand erstellen.
- [x] Einen Button zum Ein- und Ausklappen ergänzen.
- [x] Im eingeklappten Zustand eine schmale Icon-Navigation anzeigen.
- [ ] Prüfen, ob der Arbeitsbereich die verfügbare Breite sinnvoll nutzt.

#### 🧱 DAFÜR BRAUCHST DU

**React-State mit einem Boolean**

```tsx
const [isOpen, setIsOpen] = useState(true);

function toggle() {
  setIsOpen((previous) => !previous);
}
```

`useState` speichert einen veränderlichen Zustand innerhalb einer React-Komponente.

Mit der Setter-Funktion können wir den Zustand ändern. React rendert danach die betroffenen Elemente neu.

### 3 · Erste Navigation vorbereiten

- [x] Dashboard als Startansicht festlegen.
- [x] Erste Navigationspunkte als UI-Elemente erstellen.
- [x] Alle elf Seitengerüste über `activePage` und Conditional Rendering in `App.tsx` anbinden.
- [x] Den ausgewählten Eintrag über `nav-active` kennzeichnen.
- [x] Aktuell ausgewählten Bereich sichtbar hervorheben.

Die bestätigten Hauptbereiche stehen in `PROJECT_START.md`. Die Platzhalteransichten sind technisch zugeordnet. Kat hat alle Seitenwechsel im macOS-Fenster bestätigt. Die Nachweise stehen in `PROJECT_TESTING.md`.

### 4 · CUTE_COZY und Layout-Styling (nach funktionaler Grundstruktur)

- [x] Vollständigen `CUTE_COZY`-Ordner nach `public/styles/CUTE_COZY/` kopieren.
- [x] In `index.html` das Stylesheet nach den Anweisungen der CUTE_COZY-README einbinden.
- [x] Prüfen, welche vorhandenen Styles aus dem Tauri-Startertemplate mit CUTE_COZY kollidieren könnten.
- [x] Die benötigte CUTE_COZY-Grundstruktur in der React-Oberfläche verwenden.
- [x] Schriftarten, Originalassets und Runtime-Dateien im lokalen Build prüfen. Die vollständige CUTE_COZY-Bibliothek darf im lokalen App-Build enthalten sein. Private Assets und Build-Ausgaben bleiben außerhalb des öffentlichen GitHub-Repositorys.
- [x] Kollidierende Starter-Styles bereinigen. Die React-Oberfläche verwendet die CUTE_COZY-Styles ohne das zusätzliche UI-Skript.

Styling darf Codex erst auf ausdrücklichen Auftrag umsetzen. Kat behält die kreative Richtung und programmiert die Anwendungslogik.

#### 🧱 DAFÜR BRAUCHST DU

**CSS-Dateien in HTML einbinden**

```html
<link rel="stylesheet" href="pfad/zur/datei.css" />
```

Der Browser lädt dadurch das angegebene Stylesheet. Für Vite-Projekte kann bei Dateien im `public/`-Ordner die konfigurierte Basis-URL relevant sein.

**CSS-Klassen in React**

```tsx
<div className="beispiel-klasse">Beispielinhalt</div>
```

In React wird `className` statt des HTML-Attributs `class` verwendet.

### 5 · Fenster und Sidebar lokal wiederherstellen

- [x] Das Tauri Window State Plugin für das Desktop-Hauptfenster registrieren.
- [x] Die Sidebar mit Lazy State Initialization aus `localStorage` starten und Änderungen mit `useEffect` speichern.
- [x] Fenstergröße, Fensterposition und den gespeicherten Sidebar-Zustand nach App-Neustart in der macOS-Entwicklungsinstanz prüfen (T014, T015).
- [ ] Maximierungszustand und weitere Neustartfälle separat prüfen. Die Details stehen in `PROJECT_TESTING.md`.

## ✅ FERTIG, WENN

- [x] Header, Sidebar und Arbeitsbereich sichtbar sind.
- [x] Die Sidebar ein- und ausgeklappt werden kann.
- [x] Die Hauptansicht über die Navigation gewechselt werden kann.
- [ ] Das Layout bei unterschiedlichen Fenstergrößen benutzbar bleibt.
- [x] CUTE_COZY sichtbar integriert und von Kat visuell abgenommen ist.

---

# STAGE 03 · Dashboard-Grundstruktur

## 🎯 ZIEL

Eine erste gemütliche Dashboard-Startseite mit eigenständigen Widget-Bereichen entwickeln.

Das Dashboard soll bereits wie KATUARY aussehen, auch wenn die Widgets zunächst nur Beispieldaten anzeigen.

## 🔨 BAUEN

### 1 · Dashboard-Layout

- [x] Begrüßungsbereich erstellen.
- [ ] Ein responsives Raster für Widgets aufbauen.
- [ ] Eine erste Widget-Komponente entwickeln.
- [ ] Wiederverwendbare Widget-Eigenschaften überlegen.
- [ ] Beispielwidgets für Schnellzugriff, aktuellen Fokus und Dingsies anzeigen.

#### 🧱 DAFÜR BRAUCHST DU

**Komponenten mit Props**

```tsx
type CardProps = {
  title: string;
};

function Card({ title }: CardProps) {
  return <section>{title}</section>;
}
```

Props ermöglichen es, Informationen an Komponenten zu übergeben.

So kann eine gemeinsame Komponente später unterschiedliche Widget-Inhalte darstellen.

### 2 · Dashboard vorbereiten

- [ ] Widget-Inhalte zunächst mit lokalen Beispieldaten darstellen.
- [ ] Den Aufbau so gestalten, dass spätere Erweiterungen möglich bleiben.
- [ ] Dashboard bei verschiedenen Fenstergrößen testen.

Der geplante Widget-Bearbeitungsmodus mit Drag-and-drop, Größenänderungen, Hinzufügen und Entfernen bleibt ein bestätigtes Entwicklungsziel, wird aber erst in einer späteren Stage konkret ausgearbeitet.

## ✅ FERTIG, WENN

- [x] Das Dashboard beim Öffnen im macOS-Fenster als Startseite erscheint (T013).
- [ ] Mehrere Widgets sichtbar sind.
- [ ] Widgets auf einer wiederverwendbaren Komponentenstruktur aufbauen.
- [ ] Das Raster bei verschiedenen Fenstergrößen sinnvoll reagiert.

---

## Interaktive Dingsies-Pinnwand und lokale Datenhaltung

- [x] Dingsies erstellen, bearbeiten, speichern, abbrechen und löschen. Neue Zettel wechseln automatisch zwischen Rosé, Mint und Lavendel. Wichtigkeit kann markiert und zurückgenommen werden.
- [x] Für neue Zettel anhand bestehender Positionen und Abmessungen einen freien Platz suchen. Beim manuellen Ziehen sind Überlappungen zulässig. Der gegriffene Zettel kommt nach vorne.
- [x] Die Pinnwand anhand der äußeren Zettel nach rechts und unten mitwachsen lassen. Lange Anzeige- und Bearbeitungsinhalte sind im Zettel scrollbar, die Aktionsleiste bleibt außerhalb des Scrollbereichs.
- [ ] Als Nächstes lokale SQLite-Datenhaltung mit separater Datenschicht und frei wählbarem Datenverzeichnis umsetzen. Derzeit liegen die Dingsies ausschließlich im React-State und gehen beim Verlassen der Ansicht oder beim App-Neustart verloren.

Prüfstatus und persönliche Bestätigung stehen in `PROJECT_TESTING.md`. Die späteren Produktwünsche stehen in `PROJECT_START.md`.

---

## 🐇 AUSBLICK · Erste alltagstaugliche Version

Unverbindliche Orientierung bis Anfang März 2027: nach der lokalen Dingsies-Speicherung Kalender-Grundfunktionen, Aufgaben, Notizen und bei ausreichender Zeit Projektübersicht. Dashboard mit echten Daten verbinden, Sicherung und Wiederladen testen. Konkrete nächste Stage erst gemeinsam ausarbeiten, wenn das Fundament steht. Erweiterte Widgets, vollständige Kalenderlogik, KATUANION, Website Studio, ClutterScutter, Nabarvis und Private Vault bleiben langfristige Ziele. Kein Zeitdruck und keine automatische Implementierungsfreigabe.

---

> 👻 Part of **KAT · DEV TOOLS** · katcoded.de
>
> See `DEV_TOOLS_README.md` for information about this toolkit.
