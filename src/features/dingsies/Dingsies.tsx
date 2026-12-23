import "./Dingsies.css";
import { useRef, useState } from "react";
import type { PointerEvent } from "react";

// Originalgrafiken aus der lokalen CUTE_COZY-Bibliothek
const cozyAssets = `${import.meta.env.BASE_URL}styles/CUTE_COZY/`;

// =========================
// DINGSIE DATA MODEL
// =========================

// Legt fest, welche Informationen ein Dingsie besitzt
interface Dingsie {
  id: string;
  title: string;
  text: string;
  color: string;

  // Position auf unserer Pinnwand in Pixeln
  x: number;
  y: number;

  // Zeitpunkt, an dem der Gedankenblerps eingefangen wurde
  createdAt: string;

  // Ist dieser Gedankenblerps besonders wichtig?
  isImportant: boolean;
}

// Merkt sich die Ausgangssituation beim Greifen eines Zettels
interface DingsieDrag {
  id: string;
  pointerId: number;

  // Position des Mauszeigers beim Greifen
  startX: number;
  startY: number;

  // Ursprüngliche Position des Zettels
  originalX: number;
  originalY: number;

  // Bildschirmposition der Pinnwand beim Greifen
  startBoardX: number;
  startBoardY: number;
}

// Unsere abwechselnden Post-it-Farben
const dingsieColors = ["pink", "mint", "lavender"];

function Dingsies() {
  // =========================
  // 1. STATES & REFS
  // =========================

  // Sammelbehälter für sämtliche eingefangenen Dingsies
  const [dingsies, setDingsies] = useState<Dingsie[]>([]);

  // Merkt sich den aktuell eingegebenen Titel
  const [newTitle, setNewTitle] = useState("");

  // Merkt sich den aktuell eingegebenen Gedankenblerps
  const [newText, setNewText] = useState("");

  // Merkt sich, welcher Zettel gerade bearbeitet wird
  const [editingId, setEditingId] = useState<string | null>(null);

  // Zwischenspeicher für die Änderungen am Zettel
  const [editTitle, setEditTitle] = useState("");
  const [editText, setEditText] = useState("");

  // Merkt sich den aktuell gegriffenen Zettel und seine Startposition
  const dragRef = useRef<DingsieDrag | null>(null);

  // Zugriff auf unsere tatsächlich gerenderte Pinnwand
  const boardRef = useRef<HTMLDivElement | null>(null);

  // =========================
  // 2. PLATZSUCHE
  // =========================

  // Einen möglichst freien Platz für einen neuen Gedankenblerps finden
  function findFreePosition() {
    const board = boardRef.current;

    // Abstand zum Pinnwandrand und zwischen den Zetteln
    const padding = 24;
    const gap = 24;

    // Falls die Pinnwand noch nicht gerendert wurde
    if (!board) return { x: padding, y: padding };

    // Alle aktuell gerenderten Zettel auf unserer Pinnwand
    const notes = Array.from(
      board.querySelectorAll<HTMLElement>(".dingsie-note"),
    );

    // Der erste Blerps bekommt seinen Ehrenplatz
    if (notes.length === 0) {
      return { x: padding, y: padding };
    }

    // Tatsächliche Breite der vorhandenen Zettel auslesen
    const noteWidth = Math.max(...notes.map((note) => note.offsetWidth));

    // Vorsichtshalber Platz für einen hohen Zettel reservieren
    const noteHeight = Math.max(
      ...notes.map((note) => {
        const styles = getComputedStyle(note);
        const maxHeight = parseFloat(styles.maxBlockSize);

        // Bei content-box kommen Padding und Border noch dazu
        const extraHeight =
          styles.boxSizing === "border-box"
            ? 0
            : note.offsetHeight -
              note.clientHeight +
              parseFloat(styles.paddingTop) +
              parseFloat(styles.paddingBottom);

        return Math.max(
          note.offsetHeight,
          Number.isFinite(maxHeight) ? maxHeight + extraHeight : 0,
        );
      }),
    );

    // Verfügbare Breite unserer Pinnwand
    const boardWidth = board.clientWidth;

    // Platzsuche von links nach rechts und oben nach unten
    let x = padding;
    let y = padding;

    while (true) {
      // Prüfen, ob der mögliche Platz einen anderen Zettel berührt
      const overlaps = notes.some((note) => {
        return (
          x < note.offsetLeft + note.offsetWidth + gap &&
          x + noteWidth + gap > note.offsetLeft &&
          y < note.offsetTop + note.offsetHeight + gap &&
          y + noteHeight + gap > note.offsetTop
        );
      });

      // Freien Platz gefunden!
      if (!overlaps) return { x, y };

      // Nächsten möglichen Platz rechts daneben prüfen
      x += noteWidth + gap;

      // Wenn rechts kein Platz mehr ist, nächste Reihe prüfen
      if (x + noteWidth + padding > boardWidth) {
        x = padding;
        y += noteHeight + gap;
      }
    }
  }

  // =========================
  // 3. DINGSIE FUNCTIONS
  // =========================

  // Einen neuen Gedankenblerps auf der Pinnwand ablegen
  function addDingsie() {
    // Leere Gedanken brauchen keinen eigenen Zettel
    if (newText.trim() === "") return;

    // Einen freien Startplatz für unseren neuen Zettel suchen
    const position = findFreePosition();

    // Neuen Dingsie aus unseren Eingaben zusammenbauen
    const newDingsie: Dingsie = {
      id: crypto.randomUUID(),
      title: newTitle.trim(),
      text: newText.trim(),

      // Farben der Reihe nach durchwechseln
      color: dingsieColors[dingsies.length % dingsieColors.length],

      // Neuen Zettel auf einem freien Platz ablegen
      x: position.x,
      y: position.y,

      createdAt: new Date().toISOString(),

      // Neue Dingsies sind erstmal nicht als wichtig markiert
      isImportant: false,
    };

    // Neuen Zettel zur bestehenden Sammlung hinzufügen
    setDingsies((previous) => [...previous, newDingsie]);

    // Eingabefelder für den nächsten Gedanken leeren
    setNewTitle("");
    setNewText("");
  }

  // Einen bestimmten Gedankenblerps von der Pinnwand entfernen
  function deleteDingsie(id: string) {
    // Alle Dingsies behalten, deren ID NICHT der übergebenen ID entspricht
    setDingsies((previous) => previous.filter((dingsie) => dingsie.id !== id));
  }

  // Einen vorhandenen Zettel zum Bearbeiten öffnen
  function editDingsie(dingsie: Dingsie) {
    // ID des ausgewählten Zettels merken
    setEditingId(dingsie.id);

    // Vorhandenen Inhalt in die Bearbeitungsfelder übernehmen
    setEditTitle(dingsie.title);
    setEditText(dingsie.text);
  }

  // Änderungen am ausgewählten Zettel speichern
  function saveDingsie(id: string) {
    // Auch beim Bearbeiten keine leeren Gedanken erlauben
    if (editText.trim() === "") return;

    // Nur den Zettel mit der passenden ID aktualisieren
    setDingsies((previous) =>
      previous.map((dingsie) =>
        dingsie.id === id
          ? {
              ...dingsie,
              title: editTitle.trim(),
              text: editText.trim(),
            }
          : dingsie,
      ),
    );

    // Bearbeitungsmodus wieder verlassen
    setEditingId(null);
  }

  // Wichtige Gedankenblerpsis markieren oder entmarkieren
  function toggleImportant(id: string) {
    setDingsies((previous) =>
      previous.map((dingsie) =>
        dingsie.id === id
          ? {
              ...dingsie,
              isImportant: !dingsie.isImportant,
            }
          : dingsie,
      ),
    );
  }

  // =========================
  // 4. DRAG & DROP
  // =========================

  // Einen Zettel in den Vordergrund holen
  function bringToFront(id: string) {
    setDingsies((previous) => {
      const selectedDingsie = previous.find((dingsie) => dingsie.id === id);

      if (!selectedDingsie) return previous;

      // Ausgewählten Zettel ans Ende des Arrays setzen
      return [
        ...previous.filter((dingsie) => dingsie.id !== id),
        selectedDingsie,
      ];
    });
  }

  // Einen Zettel greifen
  function startDrag(event: PointerEvent<HTMLButtonElement>, dingsie: Dingsie) {
    // Nur mit der primären Maustaste greifen
    if (event.button !== 0 || dragRef.current) return;

    // Verhindert versehentliches Markieren von Text
    event.preventDefault();

    // Aktuelle Bildschirmposition unserer Pinnwand auslesen
    const boardRect = boardRef.current?.getBoundingClientRect();

    // Ausgangspositionen für die Bewegung merken
    dragRef.current = {
      id: dingsie.id,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originalX: dingsie.x,
      originalY: dingsie.y,

      // Wo befindet sich die Pinnwand beim Greifen?
      startBoardX: boardRect?.left ?? 0,
      startBoardY: boardRect?.top ?? 0,
    };

    // Gegriffenen Zettel nach vorne holen
    bringToFront(dingsie.id);

    // Mausbewegungen auch außerhalb des Griffs weiter erfassen
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  // Den gegriffenen Zettel bewegen
  function moveDingsie(event: PointerEvent<HTMLButtonElement>) {
    const drag = dragRef.current;

    // Ohne aktive Ziehbewegung gibt es nichts zu verschieben
    if (!drag || drag.pointerId !== event.pointerId) return;

    // Aktuelle Bildschirmposition unserer Pinnwand
    const boardRect = boardRef.current?.getBoundingClientRect();

    const boardX = boardRect?.left ?? 0;
    const boardY = boardRect?.top ?? 0;

    // Mausbewegung UND Bewegung der gesamten Seite berücksichtigen
    const deltaX = event.clientX - drag.startX + drag.startBoardX - boardX;

    const deltaY = event.clientY - drag.startY + drag.startBoardY - boardY;

    // Neue Position berechnen
    // Math.max verhindert das Verschwinden links oder oben
    const newX = Math.max(12, drag.originalX + deltaX);
    const newY = Math.max(12, drag.originalY + deltaY);

    // Ausschließlich die Position des gegriffenen Zettels ändern
    setDingsies((previous) =>
      previous.map((dingsie) =>
        dingsie.id === drag.id
          ? {
              ...dingsie,
              x: newX,
              y: newY,
            }
          : dingsie,
      ),
    );
  }

  // Den Zettel wieder loslassen
  function stopDrag(event: PointerEvent<HTMLButtonElement>) {
    if (dragRef.current?.pointerId !== event.pointerId) return;

    dragRef.current = null;

    // Mausbewegungen nicht länger exklusiv erfassen
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  // =========================
  // 5. MITWACHSENDE PINNWAND
  // =========================

  // Großzügige Platzreserve für Zettel, Marker und Schatten
  const noteSpaceX = 300;
  const noteSpaceY = 380;

  // Wie weit reicht unser äußerster Zettel nach rechts?
  const boardWidth = Math.max(
    0,
    ...dingsies.map((dingsie) => dingsie.x + noteSpaceX),
  );

  // Wie weit reicht unser unterster Zettel nach unten?
  const boardHeight = Math.max(
    0,
    ...dingsies.map((dingsie) => dingsie.y + noteSpaceY),
  );

  // Die Pinnwand wächst mit unseren Gedankenblerpsis.
  // Keine kleine Box mit eigener Scrollbar mehr!

  // =========================
  // 6. RENDER / UI
  // =========================

  return (
    <section className="dingsies workspace-page kat-container kat-stack">
      <header className="dingsies-heading kat-cluster">
        <h1>Dingsies</h1>
        <img
          className="dingsies-nibbs"
          src={`${cozyAssets}assets/cozy-originals/pixelbabies/nibbs/nibbs-cozy.webp`}
          alt=""
          width={56}
          height={56}
        />
      </header>

      {/* Schnellerfassung für spontane Gedankenblerpsis */}
      <form
        className="dingsies-capture kat-panel kat-stack"
        onSubmit={(event) => {
          event.preventDefault();
          addDingsie();
        }}
      >
        <label className="kat-field">
          <span>
            Titel <small>(optional)</small>
          </span>
          <input
            type="text"
            autoCorrect="off"
            spellCheck={false}
            value={newTitle}
            onChange={(event) => setNewTitle(event.target.value)}
          />
        </label>

        <label className="kat-field">
          Gedankenblerps
          <textarea
            placeholder="Was blerpst dir gerade durch den Kopf?"
            rows={3}
            autoCorrect="off"
            spellCheck={false}
            value={newText}
            onChange={(event) => setNewText(event.target.value)}
            required
          />
        </label>

        <button
          type="submit"
          className="dingsies-create kat-button kat-button--primary"
          disabled={!newText.trim()}
        >
          Dingsie erstellen
        </button>
      </form>

      {/* Unsere frei positionierbare Gedankenpinnwand */}
      <h2 className="dingsies-board-title" id="dingsies-board-title">
        Pinnwand
      </h2>

      <div
        ref={boardRef}
        className="dingsies-board kat-panel"
        role="region"
        aria-labelledby="dingsies-board-title"
        tabIndex={0}
        style={{
          minWidth: boardWidth,
          minHeight: boardHeight,
        }}
      >
        {/* Solange noch keine Gedanken eingefangen wurden */}
        {dingsies.length === 0 && (
          <div className="dingsies-empty">
            <img
              className="kat-icon"
              src={`${cozyAssets}icons/ideas.svg`}
              alt=""
            />
            <p>Hier ist noch Platz für ganz viele Blerpsis!</p>
          </div>
        )}

        {/* Für jedes gespeicherte Dingsie einen Zettel rendern */}
        {dingsies.map((dingsie) => (
          <article
            key={dingsie.id}
            className="dingsie-note"
            data-color={dingsie.color}
            data-important={dingsie.isImportant}
            style={{
              position: "absolute",
              left: dingsie.x,
              top: dingsie.y,
            }}
          >
            {/* Klebestreifen als Griff zum Verschieben des Zettels */}
            <button
              type="button"
              className="dingsie-drag-handle"
              aria-label="Dingsie verschieben"
              title="Zum Verschieben festhalten"
              onPointerDown={(event) => startDrag(event, dingsie)}
              onPointerMove={moveDingsie}
              onPointerUp={stopDrag}
              onPointerCancel={stopDrag}
              onLostPointerCapture={stopDrag}
              onClick={() => bringToFront(dingsie.id)}
            />

            {/* Wichtige Gedanken direkt am Zettelrand markieren oder entmarkieren */}
            <button
              type="button"
              className="kat-button kat-button--icon dingsie-important-button"
              aria-label="Wichtigkeit umschalten"
              aria-pressed={dingsie.isImportant}
              title={
                dingsie.isImportant
                  ? "Markierung entfernen"
                  : "Als wichtig markieren"
              }
              onClick={() => toggleImportant(dingsie.id)}
            >
              <svg
                className="dingsie-important-icon"
                viewBox="0 0 16 16"
                shapeRendering="crispEdges"
                aria-hidden="true"
              >
                <path
                  className="dingsie-important-outline"
                  d="M5 0h6v1h1v6h-1v3H5V7H4V1h1ZM6 11h4v1h1v3h-1v1H6v-1H5v-3h1Z"
                />
                <path
                  className="dingsie-important-fill"
                  d="M6 1h4v1h1v4h-1v3H6V6H5V2h1ZM6 12h4v3H6Z"
                />
              </svg>
            </button>

            {/* Je nach Modus den Inhalt oder die Eingabefelder anzeigen */}
            <div
              className="dingsie-content"
              role="group"
              aria-label="Zettelinhalt"
              tabIndex={0}
            >
              {editingId === dingsie.id ? (
                <div className="dingsie-editor kat-stack kat-field">
                  <input
                    type="text"
                    placeholder="Titel (optional)"
                    aria-label="Titel bearbeiten"
                    autoCorrect="off"
                    spellCheck={false}
                    value={editTitle}
                    onChange={(event) => setEditTitle(event.target.value)}
                  />

                  <textarea
                    rows={5}
                    aria-label="Gedankenblerps bearbeiten"
                    autoCorrect="off"
                    spellCheck={false}
                    value={editText}
                    onChange={(event) => setEditText(event.target.value)}
                  />
                </div>
              ) : (
                <>
                  {/* Titel nur anzeigen, wenn einer vorhanden ist */}
                  {dingsie.title && <h3>{dingsie.title}</h3>}

                  <p>{dingsie.text}</p>
                </>
              )}
            </div>

            {/* Aktionen für den einzelnen Zettel */}
            <footer className="dingsie-toolbar">
              <div className="dingsie-actions kat-cluster">
                {/* Zettel bearbeiten */}
                <button
                  type="button"
                  className="kat-button kat-button--icon"
                  aria-label="Bearbeiten"
                  title="Bearbeiten"
                  disabled={editingId !== null}
                  onClick={() => editDingsie(dingsie)}
                >
                  <svg
                    className="kat-icon kat-icon--sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m14 6 4 4M4 20l5-1L20 8a2.8 2.8 0 0 0-4-4L5 15z" />
                  </svg>
                </button>

                {/* Änderungen übernehmen */}
                <button
                  type="button"
                  className="kat-button kat-button--icon kat-button--primary"
                  aria-label="Speichern"
                  title="Speichern"
                  disabled={editingId !== dingsie.id || !editText.trim()}
                  onClick={() => saveDingsie(dingsie.id)}
                >
                  <img
                    className="kat-icon kat-icon--sm"
                    src={`${cozyAssets}icons/check.svg`}
                    alt=""
                  />
                </button>

                {/* Bearbeitung ohne Speichern abbrechen */}
                {editingId === dingsie.id && (
                  <button
                    type="button"
                    className="kat-button kat-button--icon"
                    aria-label="Bearbeitung abbrechen"
                    title="Bearbeitung abbrechen"
                    onClick={() => setEditingId(null)}
                  >
                    <img
                      className="kat-icon kat-icon--sm"
                      src={`${cozyAssets}icons/close.svg`}
                      alt=""
                    />
                  </button>
                )}

                {/* Zettel löschen */}
                <button
                  type="button"
                  className="kat-button kat-button--icon"
                  aria-label="Löschen"
                  title="Löschen"
                  disabled={editingId === dingsie.id}
                  onClick={() => deleteDingsie(dingsie.id)}
                >
                  <svg
                    className="kat-icon kat-icon--sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 4v5m4-5v5" />
                  </svg>
                </button>
              </div>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}

// Damit App die Seite direkt importieren kann
export default Dingsies;
