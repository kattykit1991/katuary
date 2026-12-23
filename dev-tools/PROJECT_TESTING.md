# 🧪 PROJECT TESTING

<!-- KAT · DEV TOOLS | Vorlagen-Release: v1.0.0 | 2026-11-03 -->

> Mein Testlabor für DAS DING™.
> Hier sammle ich Tests, die ich während der Planung oder Entwicklung durchführen möchte.
> Codex hilft später beim Prüfen, Dokumentieren und Finden weiterer Testfälle.
> **Geplant ≠ Getestet ≠ Bestanden.**

---

## 🎯 PURPOSE

**Was soll getestet werden – und was funktioniert tatsächlich?**

Diese Datei dokumentiert geplante und tatsächlich durchgeführte Tests für **KATUARY — Your Cozy Personal Workspace**.

Der aktuelle Testumfang konzentriert sich auf das funktionierende Tauri-Grundgerüst und die ersten drei Entwicklungsstages:

- STAGE 01 · Eigenes Fundament
- STAGE 02 · Hauptfenster und Sidebar
- STAGE 03 · Dashboard-Grundstruktur

Weitere Testfälle werden ergänzt, sobald neue Funktionen entwickelt oder konkrete Probleme entdeckt werden.

Die zugehörigen Anforderungen stehen in `PROJECT_REQUIREMENTS.md`.

---

## 📋 TEST CASES

| ID   | Added by | Test                                                                                        | Expected Result                                                                           | Status |
| ---- | -------- | ------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ------ |
| T001 | KAT      | KATUARY mit `npm run tauri dev` starten. (FR001)                                            | Ein eigenständiges macOS-Fenster öffnet sich und zeigt die Anwendung.                     | Passed |
| T002 | KAT      | Prüfen, ob das generierte React-/TypeScript-Projekt erfolgreich gebaut werden kann. (FR002) | Der Frontend-Build läuft ohne Fehler durch.                                               | Passed |
| T003 | KAT      | CUTE_COZY in die Anwendung einbinden. (FR003)                                               | Die vorgesehenen Styles werden geladen und auf die entsprechenden UI-Elemente angewendet. | Passed |
| T004 | KAT      | Die eigene KATUARY-Begrüßung anzeigen.                                                      | Die Begrüßung erscheint anstelle der Tauri-Demo-Inhalte.                                  | Passed |
| T005 | KAT      | Das KATUARY-Hauptfenster überprüfen. (FR004)                                                | Header, schmale Sidebar und Arbeitsbereich werden korrekt dargestellt.                    | Passed |
| T006 | KAT      | Sidebar ein- und ausklappen. (FR005)                                                        | Die Sidebar wechselt zwischen beiden Zuständen; der Arbeitsbereich bleibt benutzbar.      | Passed |
| T007 | KAT      | Zwischen den ersten Workspace-Ansichten navigieren. (FR006)                                 | Die ausgewählte Ansicht erscheint und der aktive Navigationspunkt wird hervorgehoben.     | Passed |
| T008 | KAT      | Dashboard mit Beispielwidgets öffnen. (FR007, FR008)                                        | Das Dashboard zeigt mehrere eigenständige Widget-Bereiche an.                             | Open   |
| T009 | KAT      | Fenstergröße verändern. (FR004, FR008)                                                      | Sidebar, Arbeitsbereich und Widgets bleiben bei verschiedenen Fenstergrößen benutzbar.    | Open   |
| T010 | KAT | Tür-Übung: Button zweimal klicken. | Statustext wechselt von geschlossen zu offen und zurück. | Passed |
| T011 | KAT | Dynamische Buttonbeschriftung der Tür prüfen. | Bei geschlossener Tür steht „Tür öffnen“, bei offener Tür „Tür schließen“. | Open |
| T012 | CODEX | Alle elf Navigations-IDs statisch gegen `App.tsx` und die Feature-Komponenten abgleichen. (FR006, FR007) | Jede ID rendert genau eine zugeordnete Komponente. `home` ist der Startwert. | Passed |
| T013 | CODEX | Aktuelles KATUARY-Fenster neu öffnen. (FR007) | Das Dashboard erscheint sofort als Startseite. | Passed |
| T014 | KAT | Fenstergröße und Fensterposition ändern, App schließen und neu starten. | Die zuletzt gespeicherte Größe und Position werden wiederhergestellt. | Passed |
| T015 | KAT | Sidebar-Zustand ändern und App neu starten. | Die Sidebar übernimmt den gespeicherten Zustand. | Passed |
| T016 | KAT | Im nativen Fenster alle elf Navigationseinträge aufrufen. (FR006) | Zu jedem Eintrag erscheint die zugehörige Ansicht. | Passed |
| T017 | CODEX | Rust und die Tauri-Registrierung des Window-State-Plugins prüfen. | Cargo-Prüfung läuft durch. Die erzeugte ACL kennt die Window-State-Berechtigungen für das Desktop-Hauptfenster. | Passed |
| T018 | KAT / CODEX | CUTE_COZY-Savepoint visuell und technisch prüfen. | Die abgenommene Oberfläche und ihre lokalen Assets sind im Build vorhanden. | Passed |

Die mit `KAT` markierten Fälle stammen aus der ursprünglichen Testplanung. `CODEX` kennzeichnet die Ergänzungen für diesen Zwischenstand.

---

## 🏷️ TEST STATUS

| Status        | Bedeutung                                        |
| ------------- | ------------------------------------------------ |
| Open          | Test geplant, noch nicht ausgeführt              |
| Passed        | Tatsächlich durchgeführt und erfolgreich         |
| Failed        | Durchgeführt, erwartetes Ergebnis nicht erreicht |
| Blocked       | Test aktuell nicht durchführbar                  |
| Manual Check  | Manuelle Überprüfung erforderlich                |
| Retest Needed | Nach einer Änderung erneut zu prüfen             |

Ein Status beschreibt das aktuelle Prüfergebnis, nicht den Implementierungsstand.

- Open ist auch erlaubt, wenn die Funktion noch nicht implementiert wurde.
- Passed setzt eine tatsächlich erfolgreiche Prüfung voraus.
- Failed bedeutet, dass ein Fehler oder eine Abweichung beobachtet wurde.
- Blocked und Manual Check benötigen eine kurze Begründung.
- Retest Needed wird verwendet, wenn ein früheres Ergebnis nicht mehr zuverlässig für den aktuellen Projektstand gilt.

**Keine Tests als bestanden markieren, nur weil Code vorhanden ist.**

---

## 🔎 TEST RESULTS

**Was wurde tatsächlich geprüft und dabei beobachtet?**

### T001 · Tauri-Desktop-App starten

- **Geprüft am:** 09.11.2026
- **Durchgeführt von:** KAT
- **Methode:** Manueller Funktionstest
- **Ausführung:** `npm run tauri dev`
- **Erwartet:** Die generierte Tauri-Anwendung öffnet ein eigenständiges macOS-Fenster.
- **Beobachtet:** Das Fenster mit dem Titel `katuary` wurde erfolgreich geöffnet. Die Standardoberfläche „Welcome to Tauri + React“ war sichtbar.
- **Ergebnis:** Passed
- **Nachweis:** Screenshot des geöffneten Desktop-Fensters vom 09.11.2026.

**Prüfgrenze:** Das Ergebnis bezieht sich auf den damaligen Entwicklungsstart. Die lokal installierbare App wird separat geprüft.

### T004 · Eigene Begrüßung

- **Geprüft:** 09.11.2026; beim Wiedereinstieg am 02.12.2026 erneut als Ausgangsstand verwendet.
- **Durchgeführt von:** KAT
- **Methode:** Manueller Sichttest im laufenden Tauri-Entwicklungsfenster.
- **Beobachtet:** Eigene KATUARY-Begrüßung wurde statt der Demo angezeigt.
- **Ergebnis:** Passed (bestätigter Gesprächs- und Screenshotnachweis).

### T010 · Tür-Übung

- **Geprüft am:** 02.12.2026
- **Durchgeführt von:** KAT
- **Methode:** Manueller Funktionstest im laufenden App-Fenster.
- **Beobachtet:** Nach Einbau des States und des Buttons bestätigte Kat, dass die Tür-Übung funktioniert.
- **Ergebnis:** Passed, auf Grundlage der Bestätigung von Kat im Chat. Kein unabhängig ausgeführter Test durch Nabi oder Codex.
- **Prüfgrenze:** T011 (dynamische Türbeschriftung) wurde damals nicht gesondert ausgeführt und bleibt als historischer Fall zur abgelösten Übung offen. Die aktuelle Sidebar hat ihren eigenen Test T006.

### T002 · TypeScript und Frontend-Build

- **Geprüft im Savepoint-Abgleich vom 22.12.2026 · Durchgeführt von CODEX.**
- `./node_modules/.bin/tsc --noEmit` und `npm run build -- --outDir <temporärer Ordner> --emptyOutDir` endeten mit Exit-Code 0. Vite erzeugte HTML-, JS- und CSS-Artefakte. Die temporäre Ausgabe wurde anschließend entfernt.
- **Ergebnis:** Passed für TypeScript und den Frontend-Build.

### T012 und T017 · Code, Cargo und Plugin-Berechtigungen

- **Geprüft im Savepoint-Abgleich vom 22.12.2026 · Durchgeführt von CODEX.**
- T012: Elf Sidebar-IDs haben je genau eine Render-Bedingung mit passendem Import und Default Export. `home` bleibt der Startwert. Die JavaScript-Ausgabe der Sidebar ist vor und nach der Kommentarbereinigung identisch.
- T017: `cargo check --manifest-path src-tauri/Cargo.toml --locked --offline` lief auf macOS arm64 erfolgreich. Das Plugin ist in Rust registriert, die Rust- und npm-Lockfiles führen Version 2.5.1. Die generierte ACL bestätigt `window-state:default` für das Fenster `main` auf macOS, Windows und Linux. Das Standardset erlaubt Abfrage des Dateinamens, Wiederherstellen und Speichern. Im React-Code gibt es keine direkten Aufrufe der Plugin-Bindings.
- `git diff --check HEAD` war ohne Befund. Die ungetrackten Kandidaten wurden zusätzlich auf Whitespace-Fehler geprüft.
- **Ergebnis:** Passed für die genannten technischen Prüfungen. Die Prüfung des tatsächlichen Verhaltens stammt von Kat.

### T005, T006, T013–T016 · Von Kat persönlich bestätigt

- **Quelle:** Kats Bestätigung im Savepoint-Auftrag. Ausgeführt von Kat in der nativen macOS-Entwicklungsinstanz.
- **T005, T006:** Header, Sidebar und Arbeitsbereich sind sichtbar. Das Layout reagiert beim Umschalten der Sidebar, der Header bleibt dabei unverändert.
- **T013, T016:** Die App öffnet auf dem Dashboard. Alle elf Navigationseinträge zeigen die zugehörige Ansicht.
- **T014, T015:** Fenstergröße, Fensterposition und der gespeicherte Sidebar-Zustand werden nach App-Neustart wiederhergestellt.

### T018 · Operation Pixelbaby-Einzug

- **Persönliche visuelle Abnahme durch Kat:** CUTE_COZY ist freigegeben. App Shell, Header, beide Sidebar-Zustände, alle elf Navigationsbereiche, aktive Hervorhebung und gleichmäßige Buttonhöhen und Abstände sind bestätigt. Dashboard mit PixelKat und der Tiny Chaos Crew sowie die Gestaltung aller zehn Unterseiten sind abgenommen. Floof, Nibbs und Plöpp sind Mädchen.
- **Technische Prüfung durch Codex:** TypeScript, Vite-Build mit Basis `/` und Test-Unterpfad `/katuary-test/`, Asset-Pfade, Cargo offline mit Lockfile und `git diff --check` erfolgreich. Das eigene EAvA-Icon liegt unter `public/icons/magic-stars.svg`. Navigation und Zustandsspeicherung sind im Vergleich zum vorigen Savepoint unverändert.
- **Vite-Hinweis:** Nur beim Test-Unterpfad konnte Vite die präfixierte öffentliche CSS-URL beim Build nicht direkt auflösen und ließ sie für die Laufzeit stehen. HTML-Link, kopiertes Stylesheet und dessen lokale Abhängigkeiten wurden im Build geprüft. Die lokale Tauri-Konfiguration verwendet die Standardbasis `/`, deren Build ohne diesen Hinweis durchlief.

### Dingsies-Savepoint · 23.12.2026

- **Persönliche Funktionstests:** Kat hat bestätigt, dass sie Dingsies bereits persönlich ausprobiert hat. Einzelne Testschritte, Ergebnisse je Funktion und genaue Testbedingungen wurden im Savepoint-Auftrag nicht benannt.
- **Statischer Codeabgleich durch Codex:** Erstellen, Editieren, Speichern, Abbrechen, Löschen, Farbwechsel bei neuen Zetteln und Wichtigkeitsmarkierung sind implementiert. Die Platzsuche für neue Zettel vermeidet belegte Flächen. Beim freien Ziehen sind Überlappungen erlaubt. Die Pinnwand wächst mit den Zettelpositionen, lange Inhalte scrollen innerhalb der Zettel. Die Dingsies liegen nur im React-State.
- **Technische Ausführung durch Codex:** TypeScript mit `tsc --noEmit`, Vite-Produktionsbuild in einem temporären Verzeichnis und `git diff --check` erfolgreich. Keine eigene GUI-Prüfung.

### Offene Prüfungen

- **T009:** Die Prüfung verschiedener Fenstergrößen mit Widgets folgt, sobald diese verfügbar sind.
- **Fenster:** Maximierungszustand, abweichende Monitorkonfiguration und erster Start ohne gespeicherten Zustand.
- **Sidebar:** Erster Start ohne gespeicherten Wert, Wiederherstellung beider Zustände als getrennte Fälle und Verhalten bei nicht verfügbarem oder unerwartet befülltem `localStorage`.
- **Lokale Installation:** Ein installierbarer Tauri-Build für Kat und dessen Startprüfung stehen aus. Der temporäre Vite-Build enthielt wie vorgesehen die lokale CUTE_COZY-Bibliothek aus `public/`. Die Bibliothek und die Build-Ausgaben bleiben von Git ausgeschlossen.

---

## 🤖 CODEX TEST WORKFLOW

**Wenn Kat Codex ausdrücklich mit dem Testen beauftragt:**

1. Lies die vorhandenen Testfälle und untersuche den tatsächlichen Projektstand.
2. Prüfe, welche Tests aktuell durchgeführt werden können.
3. Führe die möglichen Tests aus und nutze vorhandene Testwerkzeuge.
4. Aktualisiere die Statuswerte anhand der tatsächlichen Ergebnisse.
5. Dokumentiere Beobachtungen, Fehler und relevante Nachweise unter TEST RESULTS.
6. Ergänze sinnvolle fehlende Testfälle und kennzeichne sie mit `CODEX`.
7. Markiere nicht ausführbare Tests als `Blocked` oder `Manual Check`.
8. Gib Kat abschließend eine verständliche Zusammenfassung der Ergebnisse.

**Wichtig:**

- Ein Testauftrag erlaubt die Durchführung geeigneter vorhandener Tests und die Aktualisierung dieser Datei.
- Neue ausführbare Testdateien, Testskripte oder zusätzliche Dependencies benötigen eine entsprechende Autorisierung.
- Anwendungscode nicht ungefragt ändern oder reparieren.
- Fehlgeschlagene Tests nicht löschen, abschwächen oder überspringen, um ein erfolgreiches Ergebnis zu erzeugen.
- Kats Tests nicht stillschweigend entfernen oder inhaltlich umdeuten.
- Statische Codeanalyse nicht als bestandenen Verhaltenstest ausgeben.
- Nicht ausgeführte Prüfungen niemals als Passed markieren.
- `AGENTS.md` und Kats ausdrückliche Anweisungen bleiben maßgeblich.

**TESTING ≠ FIXING**

Fehler finden und dokumentieren ist der Auftrag. Fehler beheben ist ein separater Auftrag.

---

## 🧭 KAT-REGELN FÜR TESTING

- **Planung ≠ Ausführung ≠ Erfolg.** Ein eingetragener Test ist noch kein Testnachweis.
- **Tests dürfen jederzeit entstehen.** Auch spontan und ohne technische Fachsprache.
- **CODEX-Ergänzungen bleiben erkennbar.** Neue Tests werden eindeutig als CODEX markiert.
- **Nur belegte Ergebnisse eintragen.** Keine erfundenen Testläufe, Prüfungen oder Erfolge.
- **Fehler sind hilfreiche Ergebnisse.** Failed bedeutet: Hier haben wir etwas herausgefunden.
- **Testing ≠ Fixing.** Keine ungefragten Änderungen am Anwendungscode.
- **Keine doppelten Wahrheiten.** Anforderungen gehören in `PROJECT_REQUIREMENTS.md`, Bauschritte in `PROJECT_BUILD_GUIDE.md` und der aktuelle Wiedereinstiegsstand in `PROJECT_STATE.md`.
- **Keine zusätzlichen Agentenregeln.** Zuständigkeiten und Schreibrechte regelt `AGENTS.md`.
- **Kompakt bleiben.** Ausführliche Details nur dort, wo sie beim Verstehen oder Beheben eines Problems helfen.
- **Eine Datei reicht.** Keine weiteren Testmanagement-Dokumente erzeugen, solange kein echter Bedarf besteht.

---

> 👻 Part of **KAT · DEV TOOLS** · katcoded.de
>
> See `DEV_TOOLS_README.md` for information about this toolkit.
