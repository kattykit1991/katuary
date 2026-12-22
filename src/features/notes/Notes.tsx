function Notes() {
  // =========================
  // 1. RENDER / UI
  // =========================

  // Hier bekommen Notizen und eigene Ablagen ihren Platz.
  return (
    <section className="notes workspace-page kat-container kat-stack">
      <h1>Notizen</h1>
      <div className="page-placeholder kat-panel">
        <p>Der erste Zettel ist noch leer.</p>
        <img
          className="page-placeholder-art"
          src={`${import.meta.env.BASE_URL}styles/CUTE_COZY/assets/cozy-originals/pixelkat/accessories/49-cozy-notebook.webp`}
          alt=""
          width={80}
          height={80}
        />
      </div>
    </section>
  );
}

// Damit App die Seite direkt importieren kann
export default Notes;
