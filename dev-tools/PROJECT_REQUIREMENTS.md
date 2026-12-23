# 📋 PROJECT REQUIREMENTS

<!-- KAT · DEV TOOLS | Vorlagen-Release: v1.0.0 | 2026-11-03 -->

> Was muss KATUARY erfüllen – und was wurde tatsächlich überprüft?
> Anforderungen, Implementierung und Review bleiben getrennt.

---

## 🎯 PURPOSE

KATUARY wird eine private, gemütliche und modular erweiterbare Desktop-Anwendung für macOS. Kats eigener Bedarf bestimmt den Funktionsumfang. Das Ziel ist ein lokal installierbarer Build für Kat. Eine öffentliche Grundversion wäre ein separates Vorhaben.

Langfristig soll die Anwendung als persönliche Organisations- und Kommandozentrale dienen und bestehende Werkzeuge sowie ausgewählte Inhalte von `katcoded.de` verwalten können.

Diese Datei dokumentiert das technische Grundgerüst, die erste Benutzeroberfläche und die bestätigten langfristigen Funktionswünsche der Produktvision v0.4 (02.12.2026).

Der Umfang der ersten grundnutzbaren Version für Kat ist offen. Eine grundnutzbare Desktop-Version bis Anfang März 2027 ist ein unverbindliches Zwischenziel. Die späteren Anforderungen sind keine Freigabe zur sofortigen Umsetzung.

Die Tabelle unterscheidet zwischen implementierten und tatsächlich überprüften Funktionen.

---

## 📌 REQUIREMENTS

### Technisches Grundgerüst

| ID    | Requirement                                                                                               | Implementation | Review       |
| ----- | --------------------------------------------------------------------------------------------------------- | -------------- | ------------ |
| FR001 | KATUARY lässt sich unter macOS als eigenständiges Desktop-Fenster starten.                                | Done           | Passed       |
| FR002 | Die Benutzeroberfläche verwendet React und TypeScript innerhalb der Tauri-Anwendung.                      | Done           | Passed       |
| FR003 | Das vorhandene KATCODED-Designsystem CUTE_COZY wird für die KATUARY-Oberfläche eingebunden und verwendet. | Done           | Passed       |

### Hauptfenster & Navigation

| ID    | Requirement                                                                                              | Implementation | Review       |
| ----- | -------------------------------------------------------------------------------------------------------- | -------------- | ------------ |
| FR004 | KATUARY besitzt ein Hauptfenster mit Header, schmaler linker Sidebar und einem zentralen Arbeitsbereich. | Done           | Passed       |
| FR005 | Die Sidebar lässt sich ein- und ausklappen.                                                              | Done           | Passed       |
| FR006 | Über die Sidebar können die vorgesehenen Workspace-Bereiche aufgerufen werden.                           | Done           | Passed       |

### Dashboard

| ID    | Requirement                                                                       | Implementation | Review       |
| ----- | --------------------------------------------------------------------------------- | -------------- | ------------ |
| FR007 | KATUARY besitzt eine persönliche Dashboard-Startseite.                            | Done           | Passed       |
| FR008 | Das Dashboard kann verschiedene Informationen in eigenständigen Widgets anzeigen. | Open           | Not Reviewed |

### Bestätigtes späteres UI-Ziel

Die folgenden Anforderungen gehören zur bestätigten Designrichtung. Ihre Zuordnung zu einer konkreten Version ist noch offen.

| ID    | Requirement                                                                                           | Implementation | Review       |
| ----- | ----------------------------------------------------------------------------------------------------- | -------------- | ------------ |
| FR009 | Das Dashboard besitzt einen Bearbeitungsmodus, in dem Widgets hinzugefügt und entfernt werden können. | Open           | Not Reviewed |
| FR010 | Widgets können im Bearbeitungsmodus per Drag-and-drop verschoben werden.                              | Open           | Not Reviewed |
| FR011 | Widgets können im Bearbeitungsmodus vergrößert und verkleinert werden.                                | Open           | Not Reviewed |

### Alltag & lokale Grundnutzung

| ID | Requirement | Implementation | Review |
| --- | --- | --- | --- |
| FR012 | Eigener Kalender: Termine erstellen, ansehen, ändern und löschen, unabhängig von externen Kalenderdiensten. | Open | Not Reviewed |
| FR013 | Kalender mit Tages-, Wochen-, Monats-, Jahres- und Listenansichten, ein-/ausblendbaren farbigen Unterkalendern, ganztägigen Terminen, Wiederholungen und Erinnerungen. | Open | Not Reviewed |
| FR014 | Aufgaben mit Status, Prioritäten und Fälligkeit verwalten; langfristig Checklisten und Routinen unterstützen. | Open | Not Reviewed |
| FR015 | Persönliche Notizen und eigene Ablagen erstellen, organisieren und bearbeiten. | Open | Not Reviewed |
| FR016 | Dingsies unkompliziert erfassen und später optional zuordnen, ohne verpflichtende Umwandlung. | In Progress | Not Reviewed |
| FR017 | Projekte mit Status, Notizen und Roadmaps verwalten und mit Aufgaben, Terminen und Deadlines verknüpfen. | Open | Not Reviewed |
| FR018 | Echte Workspace-Daten dauerhaft speichern, nach Neustart wieder laden, sichern und wiederherstellen. | Open | Not Reviewed |

### Langfristige Funktionsbereiche & Integrationen

| ID | Requirement | Implementation | Review |
| --- | --- | --- | --- |
| FR019 | Dev Center verbindet vorhandene lokale Projekte, VS Code, kat-create, Dev Grimoire und Dev Tools, ohne diese zu ersetzen. | Open | Not Reviewed |
| FR020 | Kreativatelier und eigenständiger EAvA-Verwaltungsbereich unterstützen kreative Vorhaben. | Open | Not Reviewed |
| FR021 | ClutterScutter bleibt eigenständig; ausgewählte Worldbuilding-Übersichten, Dossierverknüpfungen und Öffnen der App über geeignete Schnittstellen ermöglichen. | Open | Not Reviewed |
| FR022 | Website Studio bietet Bearbeitung ausgewählter Website-Inhalte, Entwürfe, Vorschau und ausdrücklich bestätigtes Publishing auf katcoded.de. | Open | Not Reviewed |
| FR023 | Settings bieten Personalisierung, Themes und Verwaltung von Datensicherung und Synchronisierung. | Open | Not Reviewed |
| FR024 | Pocket Companion ermöglicht unterwegs Termine, Aufgaben, Notizen und Dingsies mit geschützter Synchronisierung, auch bei ausgeschaltetem Mac. | Open | Not Reviewed |
| FR025 | Nabi Connect ermöglicht autorisierte Lese- und Schreibaktionen aus gewöhnlichen ChatGPT-Chats, sofern die spätere Plattformintegration dies unterstützt. | Open | Not Reviewed |
| FR026 | PixelKat und Tiny Chaos Crew werden mit vorhandenen CUTE_COZY-Originalassets passend in Oberfläche und Widgets eingesetzt. | Open | Not Reviewed |

### PRIVAT!!! & Sicherheitsleitplanken

| ID | Requirement | Implementation | Review |
| --- | --- | --- | --- |
| FR027 | Private Vault importiert vertrauliche Dateien lokal verschlüsselt, erlaubt kategorisierte Einträge und deren Anzeige nach Entsperrung; keine automatische Löschung der Originale. | Open | Not Reviewed |
| FR028 | Private Vault schützt Inhalte und vertrauliche Metadaten durch geeignete Verschlüsselung, Schlüsselverwaltung, manuelle und automatische Sperrung; optional später Touch ID. | Open | Not Reviewed |
| FR029 | Vault-Daten bleiben strikt außerhalb von Cloud, Synchronisierung, Companion, KI/API, globaler Suche, regulären Exporten, Logs und unverschlüsselten Sicherungen. | Open | Not Reviewed |
| FR030 | Private Vault bietet getrennte verschlüsselte Offline-Sicherung und geprüfte Wiederherstellung; echte Geheimnisse erst nach Sicherheitsprüfung. | Open | Not Reviewed |
| FR031 | Private Daten bleiben geschützt; externe Schnittstellen erzwingen getrennte, begrenzte und widerrufbare Lese-/Schreibrechte sowie Bestätigung sensibler, destruktiver und veröffentlichender Aktionen. | Open | Not Reviewed |
| FR032 | KATUARY und angebundene eigenständige Anwendungen bleiben ohne ChatGPT nutzbar. | Open | Not Reviewed |

---

## 🔎 REVIEW NOTES

### FR001 · Desktop-Start

- **Geprüft:** 09.11.2026
- **Prüfart:** Manueller Start über `npm run tauri dev`.
- **Ergebnis:** Die Tauri-Anwendung startete erfolgreich und zeigte das React-Standardfenster als eigenständige macOS-Anwendung.
- **Nachweis:** Screenshot des geöffneten KATUARY-Fensters.
- **Grenze:** Die Prüfung eines lokal installierbaren Tauri-Builds steht aus.

Kat hat die aktuelle React-Oberfläche im nativen Tauri-Entwicklungsfenster genutzt. TypeScript und der Frontend-Build sind unter T002 dokumentiert (FR002).

Kat hat Hauptfenster und Sidebar (T005, T006), Dashboard-Start (T013) und alle elf Seitenwechsel (T016) im macOS-Entwicklungsfenster bestätigt (FR004–FR007). T012 belegt die Zuordnung zusätzlich im Code. Kat hat CUTE_COZY und die aktive Hervorhebung persönlich visuell abgenommen (FR003, T003, T007, T018). PixelKat und die Tiny Chaos Crew sind im Dashboard eingebunden. Der Widget-Anteil von FR026 und die Prüfung mit Widgets (T009) bleiben offen. Die frühere Tür-Übung ist separat unter T010 dokumentiert.

FR016 ist teilweise umgesetzt. Dingsies lassen sich im Arbeitsspeicher erfassen und auf der Pinnwand bearbeiten. Die optionale Zuordnung steht aus. Die fachlichen Anforderungen an Kalender, Aufgaben und weitere Workspace-Bereiche bleiben offen. Die lokale Speicherung von Fenster und Sidebar (T014, T015) betrifft Oberflächeneinstellungen. FR018 zu Workspace-Daten bleibt offen. Der frühere Arbeitstitel Pocket Companion in FR024 bezeichnet den geplanten Apple-Begleiter KATUANION.

---

## 🧭 KAT-REGELN FÜR REQUIREMENTS

- **Implementation ≠ Review.** Fertig programmiert ist nicht automatisch erfolgreich geprüft.
- **Nur belegte Ergebnisse eintragen.** Keine bestandenen Tests oder Reviews behaupten, die nicht durchgeführt wurden.
- **Requirements originalgetreu halten.** Die Datei beschreibt _was_, nicht die ausführliche Schrittfolge zur Umsetzung.
- **Keine doppelte Projektpflege.** Entwicklungsschritte gehören in `PROJECT_BUILD_GUIDE.md`; der aktuelle Wiedereinstiegsstand in `PROJECT_STATE.md`.
- **Kompakt bleiben.** Akzeptanzkriterien, Testdetails oder weitere Abschnitte nur ergänzen, wenn das Projekt sie wirklich braucht.
- **Keine zusätzlichen Agentenregeln.** Zuständigkeiten und Schreibrechte regelt `AGENTS.md`.

---

> 👻 Part of **KAT · DEV TOOLS** · katcoded.de
>
> See `DEV_TOOLS_README.md` for information about this toolkit.
