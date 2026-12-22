function Dingsies() {
  // =========================
  // 1. RENDER / UI
  // =========================

  // Ein Platz für schnelle Ideen, die sich später zuordnen lassen.
  return (
    <section className="dingsies workspace-page kat-container kat-stack">
      <h1>Dingsies</h1>
      <div className="page-placeholder kat-panel">
        <p>Hier dürfen spontane Blerpsis landen.</p>
        <img
          className="page-placeholder-art"
          src={`${import.meta.env.BASE_URL}styles/CUTE_COZY/assets/cozy-originals/pixelkat/accessories/60-idea-bulb.webp`}
          alt=""
          width={80}
          height={80}
        />
      </div>
    </section>
  );
}

// Damit App die Seite direkt importieren kann
export default Dingsies;
