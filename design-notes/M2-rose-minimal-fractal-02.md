# M2 — Atrium / Verzweigungen

**Projekt:** Psychotherapeutische Praxis in Mainz  
**Katalog:** M2 — Rosé/Weiß-Minimalismus, Level 2 (mittel)  
**Branch:** `design/rose-minimal-fractal-02`  
**Status:** Konzeptpass erstellt; Implementierung folgt auf demselben isolierten Branch.

## Leitidee

Ein stilles architektonisches Atrium als Metapher für innere Zusammenhänge: klare Räume, sichtbare Verbindungen und ein verzweigendes Fraktal. Die Gestaltung bleibt minimalistisch, bekommt aber mehr räumliche Tiefe und eine eigenständige grafische Sprache als M1.

## Abgrenzung zu M1

M1 (`previews/rose-minimal-01`) verwendet eine roséfarbene Fläche, zentrierte Serifentypografie und eine horizontale Folge abstrakter Bögen. M2 darf diese Kombination nicht übernehmen.

M2 setzt stattdessen auf:
- asymmetrisches zweispaltiges Editorial-Hero statt zentrierter Titelkomposition;
- architektonische Axonometrie / Atrium mit orthogonalen Linien statt Bogenmotiv;
- ein verzweigtes Fraktal als sekundäre, semantisch begründete Grafik;
- dunkles Tannengrün, Kreideweiß und zurückhaltendes Kupfer statt einer rosa-beigen Ton-in-Ton-Palette;
- eine Mischung aus sachlicher Grotesk und zurückhaltender Serifenschrift;
- klar definierte, unterschiedlich gewichtete Inhaltszonen statt gleichförmiger cremefarbener Abschnitte.

## Visuelles System

- **Farben:** Kreide `#F3F1E9`, tiefes Tannengrün `#243A35`, gedämpftes Kupfer `#B87555`, Salbei `#AEBBB0`, Graphit `#252B29`.
- **Typografie:** DM Sans für Navigation, Fließtext und Meta-Angaben; DM Serif Display für wenige große redaktionelle Überschriften.
- **Komposition:** linksbündige Headline und kurzer Lead; rechts eine eigenständige SVG-Architekturillustration mit Fraktal. Viel Weißraum, asymmetrische Spalten, feine technische Linien.
- **Bildsprache:** eigens gezeichnete Vektorarchitektur, keine Stockfoto-Arkaden und keine wiederverwendeten Bögen aus M1.
- **Interaktion:** ruhiger Sprachwechsel DE/RU, Sprungnavigation, dezente Eintrittsanimation nur bei `prefers-reduced-motion: no-preference`.
- **Mobile:** gestapelte Komposition; Architektur bleibt lesbar und wird nicht auf winzige Dekoration reduziert.

## Level-2-Komplexität

M2 ergänzt M1 um eine eigens entwickelte räumliche Illustration, eine zweite grafische Ebene (Fraktal), differenzierte Flächenkontraste und eine anspruchsvollere responsive Komposition. Es bleibt bewusst ohne WebGL, komplexe 3D-Engine oder schwere Scroll-Animation, damit M3 und M4 noch deutlich mehr technische und visuelle Entwicklungsspielräume behalten.

## Geplante Ausbaureserve

- **M3:** komplexere räumliche Perspektive, mehrere zusammenhängende architektonische Zustände oder interaktive Fraktal-Exploration.
- **M4:** eigenständige, anspruchsvolle räumliche Erzählung mit ausgearbeiteter Interaktion und stärkerer Transformation des Layouts.

## Abnahmekriterien

- [ ] Erster Bildschirm ist sofort von M1 unterscheidbar.
- [ ] Keine Bögen, keine rosa-beige Ton-in-Ton-Komposition und keine zentrierte M1-Hero-Struktur.
- [ ] Architektur und Fraktal sind als eigens gestaltete SVG-Grafik vorhanden.
- [ ] Die Seite bleibt minimalistisch und gut lesbar.
- [ ] DE/RU-Sprachwechsel funktioniert für alle relevanten Inhalte.
- [ ] Mobile- und Desktop-Layouts geprüft.
- [ ] Kontaktinformationen entsprechen den bereits freigegebenen Projektdaten.
- [ ] Reduced Motion wird respektiert.

## Technische Grenzen

Keine Änderung an `main`, `design/rose-minimal-site-01`, `design/02-architecture-of-light` oder bestehenden Lost-Place-/Korridor-Branches. M2 wird isoliert entwickelt und zunächst als eigener Preview-Pfad bereitgestellt.


## QA-Nachtrag — 25.12.2026

### Technische Nachbesserungen
- Skip-Link zum Hauptinhalt ergänzt.
- Sichtbare Tastatur-Fokusmarkierung mit `:focus-visible` ergänzt.
- Sprungziele mit `scroll-margin-top` versehen.
- Überschriften mit `text-wrap: balance` stabilisiert.
- Mobile Navigation: Navigationslinks bleiben auf schmalen Viewports sichtbar; Header darf umbrechen.
- Sprachumschalter meldet den Zustand zusätzlich über `aria-pressed`.
- Touch-Verhalten und Tap-Hervorhebung für den Sprachumschalter festgelegt.
- Vorhandene Reduced-Motion-Regel bleibt erhalten.

### Verifikation
- Datei nach dem Commit erneut aus GitHub gelesen.
- Automatisierte Strukturchecks: Skip-Link, Main-Ziel, Fokuszustand, Mobile-Navigation, Sprachumschalter-Zustand, Reduced Motion, SVG, DE/RU-Marker und E-Mail-Kontakt vorhanden.
- Branch-Vergleich: 3 Commits vor `main`, 0 Commits zurück; weiterhin nur die 2 vorgesehenen Dateien geändert.
- GitHub Actions / Statuschecks: keine Läufe bzw. Statusmeldungen für diesen Commit gefunden.
- **Visuelle Browserprüfung Desktop/Mobile: noch offen.** Keine Browser-Preview wurde in dieser Umgebung erfolgreich geöffnet; daher keine visuelle Abnahme behauptet.

### Status
M2 ist technisch nachgebessert, aber noch nicht final abgenommen. PR #4 bleibt Draft und wird nicht gemergt.
