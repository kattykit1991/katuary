function PrivateVault() {
  // =========================
  // 1. RENDER / UI
  // =========================

  // Vorerst nur die Ansicht im Hauptbereich. Der Tresor kommt später.
  return (
    <section className="private-vault">
      <h1>🔒 Private Vault</h1>
      <p>Hier entsteht ein lokaler Tresor.</p>
    </section>
  );
}

// Damit App die Seite direkt importieren kann
export default PrivateVault;
