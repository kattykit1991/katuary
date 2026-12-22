function Dashboard() {
  // =========================
  // 1. RENDER / UI
  // =========================

  // Startseite unseres Blankie-Forts
  // Hier finden später unsere Dashboard-Widgets ihr Zuhause
  return (
    <section className="dashboard kat-container kat-stack">
      <div className="dashboard-welcome kat-panel ready-bg-warm">
        <div className="dashboard-welcome-copy">
          <h1>Willkommen im Blankie-Fort, Kat!</h1>
          <p>Dein gemütlicher Platz für Ideen, Projekte und kleine Chaosmomente.</p>
        </div>
        <img
          className="dashboard-pixelkat"
          src={`${import.meta.env.BASE_URL}styles/CUTE_COZY/assets/cozy-originals/pixelkat/cozy/39-blanket-burrito.webp`}
          alt="PixelKat, in ihre Herzchendecke eingekuschelt"
          width={176}
          height={176}
        />
      </div>

      <img
        className="dashboard-divider"
        src={`${import.meta.env.BASE_URL}styles/CUTE_COZY/decorations/divider.svg`}
        alt=""
        width={120}
        height={24}
      />

      <figure className="dashboard-crew kat-card">
        <img
          className="dashboard-crew-art"
          src={`${import.meta.env.BASE_URL}styles/CUTE_COZY/assets/cozy-originals/pixelbabies/group/tiny-chaos-crew-group.webp`}
          alt=""
          width={192}
          height={120}
        />
        <figcaption className="kat-card__body">
          <strong>Tiny Chaos Crew</strong>
          <span className="kat-muted">Floof, Nibbs und Plöpp</span>
        </figcaption>
      </figure>
    </section>
  );
}

// Komponente für andere Dateien verfügbar machen
export default Dashboard;
