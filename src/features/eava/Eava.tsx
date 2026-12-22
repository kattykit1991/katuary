function Eava() {
  // =========================
  // 1. RENDER / UI
  // =========================

  // EAvA bekommt einen eigenen Bereich für die spätere Verwaltung.
  return (
    <section className="eava workspace-page kat-container kat-stack">
      <h1>EAvA</h1>
      <div className="page-placeholder kat-panel">
        <p>Hier entsteht die EAvA-Ecke.</p>
        <img
          className="page-placeholder-art"
          src={`${import.meta.env.BASE_URL}styles/CUTE_COZY/assets/cozy-originals/pixelkat/accessories/57-magical-stars.webp`}
          alt=""
          width={80}
          height={80}
        />
      </div>
    </section>
  );
}

// Damit App die Seite direkt importieren kann
export default Eava;
