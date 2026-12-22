function Tasks() {
  // =========================
  // 1. RENDER / UI
  // =========================

  // Hier kommen später Aufgaben und Checklisten zusammen.
  return (
    <section className="tasks workspace-page kat-container kat-stack">
      <h1>Aufgaben</h1>
      <div className="page-placeholder kat-panel">
        <p>Die To-dos warten noch auf ihre erste Liste.</p>
        <img
          className="page-placeholder-art"
          src={`${import.meta.env.BASE_URL}styles/CUTE_COZY/assets/cozy-originals/pixelkat/accessories/59-project-sticky-notes.webp`}
          alt=""
          width={80}
          height={80}
        />
      </div>
    </section>
  );
}

// Damit App die Seite direkt importieren kann
export default Tasks;
