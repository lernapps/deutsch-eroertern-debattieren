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

- Gliedern: `Gliederung` (Muster `linear`, `sanduhr`, `reissverschluss`; Logik in `Muster.ts`), Daten
  `gliederungen.yaml`, Meldungen `gliederung-texte.yaml`. Linear fragt nach Sach- oder W-Fragen (`frageProW`,
  `frageContraW`), dialektisch nach Entscheidungsfragen („Soll …?“).
- Argumente: `Argumentbaukasten`, Modi `dialektik` (`dialektik-fragen.yaml`), `stecken` mit `quellePflicht`
  (`material-fragen.yaml`, je Argument steht der Beleg mit Quelle vor dem ohne), `zerlegen` (`fremdtexte.yaml`);
  Meldungen `baukasten-texte.yaml`.
- Gespräche: `Gespraechsszene`, `finden` (`szenen-leitung.yaml`, `szenen-debatte.yaml`, Arten in `arten-*.yaml`) und
  `weiter` (`szenen-leitung-weiter.yaml`); je Szene vier Blasen, die Leitung spricht zweimal (gut und schlecht), damit
  ihr Name die Lösung nicht verrät.
- Schreibwege: `Schreibfahrplan` mit `schreibformen-{linear,dialektisch,material,analyse,kommentar,rezension}.yaml`.
- Lesen und Markieren: `TextReader` und `MarkingExercise` (dünne Hüllen) mit Texten in `src/texts/*.md`; jeder Text
  braucht `source` und `licence`.
- Pflichtübung je Seite: eine feste Frage der Runtime. Offene Aufgabe: `open-task`, `source` als `/kapitel/seite/#abschnitt`.
- Einfachauswahl: immer drei Antworten, richtige Stelle gemischt, richtige nicht auffällig die längste (Test
  `Zufall.test.ts`).

## Figures

Selbst gezeichnete SVG in `src/images/` (Gliederung, Sanduhr, Reißverschluss), Beschriftung mit Wörtern, nie nur
Farbe; `source: eigene Zeichnung`, `author: Für diese App gezeichnet`, `licence: CC-BY-4.0`.

## Sources

Lernlandkarte Deutsch (lernapps.net); Amtliches Regelwerk für Anführungszeichen. Sachtexte, Material, Personen, Werke
und Zahlen sind erfunden und auf der Seite als erfunden gekennzeichnet. Echte Tatsachen nur mit genannter Quelle.

## Adding a chapter or round

1. Baustein aus der Karte wählen. 2. Ordner unter `src/` mit `chapter.yaml` und Seiten; in `src/app.yaml` eintragen.
3. Daten in `src/data/`, Meldungen der Komponenten dort. 4. 1 bis 3 ihrer Übungen in `selfAssessment` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt. 5. `npx --no -- lernapps check`. 6. Commit.

## Rules learned from mistakes

- Die richtige Option steht nicht immer an derselben Stelle; gleich viele Optionen je Aufgabe (Funde Welle 1).
- Der Generator lehnt keine zulässige Lösung ab; ein Test geht alle Aufgaben durch (Funde Welle 1).
- Absurde Sätze nur in generierten Übungen, etwa einer von sieben (Nachtrag 6).
- Tabellen höchstens zwei Spalten, sonst scrollen sie auf dem Handy.
- Reihenfolge-Aufgaben ohne Zahlen in den Teilen.
- Eigene Komponenten speichern nichts und fragen nie nach Namen (Nachtrag 6).
- Zitate auf anderen Seiten und in Musterlösungen wörtlich am Text prüfen; Zeilenangaben an der angezeigten Zählung.
- Eine „richtige“ Zusammenfassung nennt nur, was im Gespräch wirklich gesagt wurde.
- Falsche Antworten sind knapp daneben (schiefe Zusammenfassung, neues Argument im Schluss), nicht unhöflich oder absurd.
- Karten im Schreibfahrplan sind als Frage oder Moment formuliert, damit nicht das erste Wort die Station verrät.
