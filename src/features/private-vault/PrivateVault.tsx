function PrivateVault() {
  // =========================
  // 1. RENDER / UI
  // =========================

  // Vorerst nur die Ansicht im Hauptbereich. Der Tresor kommt später.
  return (
    <section className="private-vault workspace-page kat-container kat-stack">
      <h1>Private Vault</h1>
      <div className="page-placeholder kat-panel">
        <p>Hier entsteht ein lokaler Tresor.</p>
      </div>
    </section>
  );
}

// Damit App die Seite direkt importieren kann
export default PrivateVault;
