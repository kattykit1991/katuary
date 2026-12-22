function DevCenter() {
  // =========================
  // 1. RENDER / UI
  // =========================

  // Hier landen später die Links zu lokalen Projekten und Dev-Tools.
  return (
    <section className="dev-center workspace-page kat-container kat-stack">
      <h1>Dev Center</h1>
      <div className="page-placeholder kat-panel">
        <p>Werkbank steht. Die Projekte ziehen später ein.</p>
        <img
          className="page-placeholder-art"
          src={`${import.meta.env.BASE_URL}styles/CUTE_COZY/assets/cozy-originals/pixelkat/accessories/55-code-symbols.webp`}
          alt=""
          width={80}
          height={80}
        />
      </div>
    </section>
  );
}

// Damit App die Seite direkt importieren kann
export default DevCenter;
