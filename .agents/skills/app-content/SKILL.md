---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

## Curriculum

Deutsch, Richtstufe 9-10 laut Bauauftrag lernapps/apps#1504 (keine Klassenstufe in Titeln und Texten der App).
Orientierung: Lernlandkarte Deutsch. KMK-Bildungsstandards nicht selbst gelesen.

## Competencies

| Kapitel | Baustein | Seite (Datei) |
|---|---|---|
| gliedern | gliederung-erstellen | gliedern/gliederung |
| gliedern | lineare-eroerterung | gliedern/einleitung-schluss, gliedern/lineare-schreiben |
| dialektisch | dialektische-eroerterung | dialektisch/muster, dialektisch/abwaegen-schreiben |
| material | materialgestuetzt-argumentieren | material/sichten, material/aus-material-schreiben |
| untersuchen | argumentation-untersuchen | untersuchen/zerlegen, untersuchen/absicht |
| untersuchen | sachtextanalyse-schreiben | untersuchen/analyse-schreiben |
| urteilen | kommentar-schreiben | urteilen/kommentar |
| urteilen | rezension | urteilen/rezension |
| leiten | gespraech-leiten | leiten/diskussionsleitung |
| leiten | debatte | leiten/debatte |

Wiederholungsseiten `das-brauchst-du` in gliedern, material, untersuchen, urteilen, leiten.
Die „Ich kann“-Sätze stehen in der Karte (deutsch.json) und im Bauauftrag.

## Content structure

Je Seite: Abschnitt `einstieg` (eine Aufgabe zum Ausprobieren), `prinzip` (Regel, Beispiel, Gegenbeispiel, typischer
Fehler), `ueben` (leicht zu schwer), am Kapitelende `schreiben` mit `open-task` (2 bis 5 Prüfpunkte, Musterlösung).
Jede Seite eine eigene Streitfrage oder ein eigener Text; keine durchgehende Geschichte. Höchstens 350 Wörter Lesetext.

## Terminology

These, Begründung, Beispiel, Beleg, Gegenargument, Entkräftung, Überredung, Information, Gliederung, Schreibfahrplan.
Anrede „du“. Anführungszeichen „…“. „Verfasserin oder Verfasser“ statt nur „Autor“.
Debatte: Rollen und Redezeiten im Text beschrieben, keine Namen geschützter Formate.

## Exercise patterns

- Gewichten, Ordnen, Gliedern: generiert in `Argumentbaukasten` (Modi `ordnen`, `dialektik`) und `Gliederung`
  (Daten `src/data/gliederungen.yaml`, `streitfragen.yaml`).
- Zerlegen: `Argumentbaukasten` Modus `zerlegen` mit festen Texten.
- Gespräche: `Gespraechsszene` mit Szenen in `src/data/szenen-*.yaml`.
- Schreibwege: `Schreibfahrplan` mit `src/data/schreibformen-*.yaml`.
- Markieren: annotierter Text und Markierübung aus app-templates (dünne Hülle).
- Pflichtübung je Seite: eine feste Frage der Runtime (Probe oder typischer Fehler). Offene Aufgabe: `open-task`.

## Figures

Selbst gezeichnete SVG in `src/images/` (Gliederung, Sanduhr, Reißverschluss), Beschriftung mit Wörtern, nie nur
Farbe; `source: eigene Zeichnung`, `licence: CC-BY-4.0`.

## Sources

Lernlandkarte Deutsch (lernapps.net); Amtliches Regelwerk für Anführungszeichen. Sachtexte, Material, Personen, Werke
und Zahlen sind erfunden und auf der Seite als erfunden gekennzeichnet. Echte Tatsachen nur mit genannter Quelle.

## Adding a chapter or round

1. Baustein aus der Karte wählen. 2. Ordner unter `src/` mit `chapter.yaml` und Seiten; in `src/app.yaml` eintragen.
3. Daten in `src/data/`, Meldungen der Komponenten dort. 4. `npx --no -- lernapps check`. 5. Commit.

## Rules learned from mistakes

- Die richtige Option steht nicht immer an derselben Stelle; gleich viele Optionen je Aufgabe (Funde Welle 1).
- Der Generator lehnt keine zulässige Lösung ab; ein Test geht alle Aufgaben durch (Funde Welle 1).
- Absurde Sätze nur in generierten Übungen, etwa einer von sieben (Nachtrag 6).
- Eigene Komponenten speichern nichts und fragen nie nach Namen (Nachtrag 6).
