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

Je Inhaltsseite in dieser Reihenfolge:

1. Ein Textblock vor dem ersten Abschnitt: knüpft an die vorige Seite an und nennt in einer Lage aus dem Leben, wozu man
   das lernt (nicht „Hier lernst du …“).
2. Abschnitt `einstieg`: ein Fund oder Rätsel, an dem man selbst etwas bemerkt (Titel benennt den Fund).
3. Abschnitt `prinzip`: eine Erklärung im Fließtext, die diesen Fund erklärt, mit höchstens einem Merksatz. Keine zweite
   Box mit demselben Inhalt. Tabelle nur als Wortvorrat, Definition (füllt das Glossar) nur für ein neues Fachwort, der Fließtext sagt dann nicht dasselbe noch einmal; Bild nur, wenn es etwas
   zeigt, was der Text nicht kann.
4. Abschnitt `ueben`: leicht zu schwer, begründen und anwenden.
5. Offene Aufgabe (außer `muster` und `sichten`): Lage mit Adressat, abgedrucktes Material (ausgedacht), Urteil oder
   Transfer; 2 bis 5 Prüfpunkte nennen den Inhalt, der an diesem Material stehen muss; Musterlösung erfüllt genau diese.

Jede Seite eine eigene Streitfrage oder ein eigener Text; keine durchgehende Geschichte. Höchstens 350 Wörter
Erklärtext. Keine Klassenstufe in Texten, auch nicht in Szenen, Autorenzeilen oder Zählungen („Umwelt-AG“ statt Klasse).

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
- Schreibwege: Karten-Sortieren mit `Schreibfahrplan` nur in Kapitel 1 und 2 (`schreibformen-{linear,dialektisch}.yaml`).
  Ab Kapitel 3 zeigt `SchreibfahrplanAnzeige` die Station, dazu eine Aufgabe zum Überarbeiten eines Entwurfs.
- Gewicht: Zuerst zählt die Schwere der Folge (schwer: Gesundheit, Sicherheit, gleiche Chancen, Lernen; mittel: Alltag spürbar
  geändert; leicht: Geschmack, Bequemlichkeit), dann wie viele, dann der Beleg. Beleg-Wörter und Mengenwörter stehen
  bei allen Gewichten, damit man das Gewicht nicht am Satzanfang abliest.
- Lesen und Markieren: `TextReader` und `MarkingExercise` (dünne Hüllen) mit Texten in `src/texts/*.md`; jeder Text
  braucht `source` und `licence`.
- Pflichtübung je Seite: eine feste Frage der Runtime. Offene Aufgabe: `open-task`, `source` als `/kapitel/seite/#abschnitt`.
  Zitate mit „>“ im Aufgabentext lehnt der Build ab: Material als Liste oder Absatz schreiben.
- Zuordnungen: Etiketten neutral und gleich gebaut; sie verraten die Lösung sonst (Auswahlfrage statt Zuordnung).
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
- Mehrfachauswahl: die Zahl der richtigen Antworten wechselt (1 bis 3 von 4).
- Die erste Erklärung eines Fundes steht in `prinzip`, nie als Lösungshinweis in der Frage davor.
- Musterlösungen erfüllen jeden Punkt ihrer Checkliste und antworten genau auf die gestellte Frage.
- Wer eine Lösung oder Frage ändert, prüft, ob die Aufgaben darüber noch zum selben Text passen.
- Karten im Schreibfahrplan sind als Frage oder Moment formuliert, damit nicht das erste Wort die Station verrät.
- Merksatz und Erklärung sagen das, was der Fund gezeigt hat; das Beispiel in `prinzip` ist nie die richtige Option
  einer Übung darunter.
- Herkunftsmarkierte Figurennamen bekommen nicht die Rolle, die etwas falsch macht.
- Zitate aus einem abgedruckten Text stehen in der Erklärung wörtlich.
