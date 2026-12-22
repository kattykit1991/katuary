function Creative() {
  // =========================
  // 1. RENDER / UI
  // =========================

  // Eigener Bereich für Zeichnen, Pixelart und Schreiben.
  return (
    <section className="creative workspace-page kat-container kat-stack">
      <h1>Kreativatelier</h1>
      <div className="page-placeholder kat-panel">
        <p>Die Stifte sind gespitzt.</p>
        <img
          className="page-placeholder-art"
          src={`${import.meta.env.BASE_URL}styles/CUTE_COZY/assets/cozy-originals/pixelkat/accessories/50-pink-pencil.webp`}
          alt=""
          width={80}
          height={80}
        />
      </div>
    </section>
  );
}

// Damit App die Seite direkt importieren kann
export default Creative;
