---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 1
failedChecks: { checks-pass: 8 }
---

# Plan: deutsch-eroertern-debattieren, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-24. Explore, Plan, Code, Commit.*

## Goal

Lernende gliedern und schreiben Erörterungen, argumentieren mit Material, untersuchen fremde Argumentationen und
Sachtexte, schreiben Kommentar und Rezension und leiten Diskussion und Debatte.

## Key decisions

- Archetyp `explainer`: Erklärseiten mit Übungen dazwischen (lernapps/apps#1504).
- Format 2, `subject: deutsch` (Stränge schreiben, sprechen-zuhoeren, texte-medien); jede Seite übt Bausteine eines Strangs.
- Branch `work`; Vorschau-PR ja, Merge und Katalogeintrag machen Mensch und Orchestrator.
- K-10 Kopie aus deutsch-argumentieren-und-diskutieren; `information` nur in `zerlegen`; Reißverschluss beginnt mit der Gegenseite; Argumentarten nur als Daten und feste Fragen (Orchestrator).
- K-09 kommt nicht vor; Baukasten und Gliederung sind eigene Blöcke unter dem Schreibfahrplan (Orchestrator).
- Die Argumentbaukasten-Kopie braucht die Musterseite nicht; sie kommt mit Kapitel dialektisch.
- `scope` ja: Die App hat offene Aufgaben (open-task).
- Sachtexte in Kapitel 4 mit `AnnotatedText` und Markierübung aus app-templates (Orchestrator).

## Notes

- Lern- und Fachprüfung der ganzen App (zwei getrennte Prüfer): falsche Zitate, erfundene Angaben in Zusammenfassungen und Musterlösungen, Widersprüche (Redezeit, Rezensionstext) behoben; absurde falsche Antworten durch knappe ersetzt; Karten des Schreibfahrplans neu formuliert; zweiter Baukasten auf „Material sichten“ entfernt. Offen: Zuordnen und Reihenfolge sagen bei Fehlern nur die Anzahl (Plattform); Reihenfolge-Aufgaben brechen Wörter auf 360 px (Plattform).

- Abschlussprüfung (dritter Prüfer) und zweite Runde beider Prüfer: Sachfehler, Musterlösungen gegen die eigene Checkliste, Gewichte am Wortlaut ablesbar, karikierte Gesprächsszenen, sechsfaches Karten-Sortieren behoben; neuer Kommentartext für die Analyse, zweites Materialpaket, zwei weitere Zerlege-Texte.
- Bleibt offen: Reihenfolge-Aufgaben sind bei 360 px sehr schmal (89 px Textspalte) und melden wie Zuordnen nur die Anzahl (Plattform). Die Verbindungswörter in den Reihenfolge-Karten sind entfernt. Die dritte Gliederungsebene (2.3.1) wird nur in einer Frage geprüft, nicht im Baustein. Texte und Musterlösungen sind kurz (höchstens rund 22 Zeilen); Material als Tabelle, ohne Grafik.
- Nicht geprüft: Bildschirmleser, Dunkelmodus, Markieren mit dem Finger auf einem echten Gerät, Fotoweg der offenen Aufgaben, Tutor, alle Zufallsfälle von Hand.

- Freigabe zur Veröffentlichung, Worte des Creators (über den Orchestrator): „Alles darf nach den letzten Überarbeitungen nach Fable Review Live gehen“. PR #1 ist gemergt (1ad353c). Veröffentlichung prüfen und Katalogeintrag übernimmt der Orchestrator.

**Bausteine** (Lernlandkarte Deutsch, deutsch.json, geöffnet 2026-12-24), je Kapitel:

1. gliederung-erstellen, lineare-eroerterung (schreiben)
2. dialektische-eroerterung (schreiben)
3. materialgestuetzt-argumentieren (schreiben)
4. argumentation-untersuchen (texte-medien), sachtextanalyse-schreiben (schreiben)
5. kommentar-schreiben, rezension (schreiben)
6. gespraech-leiten, debatte (sprechen-zuhoeren)

**Seiten je Baustein:** gliederung-erstellen → gliedern/gliederung; lineare-eroerterung → gliedern/einleitung-schluss, gliedern/lineare-schreiben;
dialektische-eroerterung → dialektisch/muster, dialektisch/abwaegen-schreiben; materialgestuetzt-argumentieren → material/sichten,
material/aus-material-schreiben; argumentation-untersuchen → untersuchen/zerlegen, untersuchen/absicht; sachtextanalyse-schreiben →
untersuchen/analyse-schreiben; kommentar-schreiben → urteilen/kommentar; rezension → urteilen/rezension; gespraech-leiten →
leiten/diskussionsleitung; debatte → leiten/debatte. Nicht in der App geübt und wiederholt: argumente-ordnen, schreibplan, zitieren,
argument-aufbauen, nachricht-und-kommentar, sachtext-zusammenfassen, buch-vorstellen, diskussion-fuehren.

**Wege und Fehlvorstellungen** (Kind leitet ab, Rückmeldung fängt den Fehler):

- gliederung-erstellen: aus der geordneten Waage wird die Nummerierung. Fehler: Unterpunkt steht allein; stärkstes Argument zuerst.
- lineare-eroerterung: Gliederung wird Text. Fehler: Einleitung nimmt das Urteil vorweg; Argumente ohne Überleitung; Schluss bringt ein neues Argument.
- dialektische-eroerterung: zwei Muster an der Waage. Fehler: Seiten ohne Muster; eigene Seite nicht zuletzt; Schluss wiederholt statt abzuwägen.
- materialgestuetzt-argumentieren: Material sichten, Beleg zustecken. Fehler: Beleg klingt ähnlich, stützt aber nicht; Quelle fehlt.
- argumentation-untersuchen: Sätze zerlegen. Fehler: Beispiel für Begründung gehalten; Information für These.
- sachtextanalyse-schreiben: Analyse in Teilen. Fehler: Nacherzählen statt untersuchen; Mittel ohne Zitat und Wirkung.
- kommentar-schreiben: Nachricht und Meinung trennen. Fehler: Meinung im Nachrichtenteil; keine Position.
- rezension: Urteil nach Kriterien. Fehler: Schwärmen ohne Begründung; Ende verraten.
- gespraech-leiten: Stelle finden, Impuls wählen. Fehler: Leitung redet mit statt zu leiten; Zusammenfassung einseitig.
- debatte: Regeln und Runden. Fehler: gegen Redezeit, Reihenfolge oder zugeloste Seite.

**Umfang:** drin ist, was unter „Hier stehen“ in #1504 steht. Draußen: Argument aufbauen, Leserbrief, Diskussion führen (E23),
Zitieren und Exzerpt (E28, nur wiederholt), Sprache und Wirkung (E26, nur genannt), literarische Analyse (E30, E31).
Sprache: nur Deutsch. Keine Klassenstufe in Titeln und Texten.

**Quellen:** Lernlandkarte Deutsch; Amtliches Regelwerk (Anführungszeichen, vor der Fachprüfung geöffnet).
Sachtexte, Material, Werke und Personen sind erfunden und als erfunden gekennzeichnet.
Ungeprüft: `.vibe/research-deutsch.md` aus lernapps/apps (kein Zugriff), KMK-Bildungsstandards nicht selbst gelesen.

## Explore

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] (skipped: schon beim Auftrag geschehen: lernapps skills --archetype explainer) Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Orchestrator, Checkpoint Recherche: Ja zu allen sechs Punkten.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

- Goal: #1504: „Ich wäge Argumente ab und schreibe darüber eine Erörterung, einen Kommentar oder eine Rezension. Ich untersuche, wie andere argumentieren, und leite Diskussionen und Debatten.“
- Learners: Deutsch, Richtstufe 9-10 (#1504); sie kennen den Argumentationsbaukasten aus E08 und E23.
- Model and focus: Vorbilder deutsch-argumentieren-und-diskutieren und deutsch-sprache-und-wirkung (Auftrag).
- Hurdles: siehe „Notes“ (aus #1504, „Falsche Antwort“).
- Content: ich schreibe nach #1504; Orchestrator prüft fachlich.
- Amount: alle 10 Bausteine in der ersten Version.
- Languages: nur Deutsch.
- Look and feel: fixed by the archetype.
- Terms: These, Begründung, Beispiel, Beleg, Gegenargument, Entkräftung, Gliederung, Schreibfahrplan.
- Finding the app: Erörterung schreiben, Gliederung, Sachtextanalyse, Kommentar, Rezension, Debatte (guess).

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator: Ja zum Plan. Debatte ohne Namen geschützter Formate, Rollen und Redezeiten im Text, ausgedachte Streitfragen. Rezension: Werke ausgedacht oder gemeinfrei; Inhaltsangabe und Urteil getrennt.

### Content method

**Seiten** (R = Wiederholungsseite):

| Kapitel | Seiten |
|---|---|
| 1 `gliedern` | R (argumente-ordnen, schreibplan); gliederung; einleitung-schluss; lineare-schreiben |
| 2 `dialektisch` | muster; abwaegen-schreiben |
| 3 `material` | R (zitieren); sichten; aus-material-schreiben |
| 4 `untersuchen` | R (argument-aufbauen, nachricht-und-kommentar, sachtext-zusammenfassen); zerlegen; absicht; analyse-schreiben |
| 5 `urteilen` | R (buch-vorstellen); kommentar; rezension |
| 6 `leiten` | R (diskussion-fuehren); diskussionsleitung; debatte |

**Muster je Seite:** erst eine Aufgabe zum Ausprobieren, dann Prinzip, Beispiel, Gegenbeispiel, typischer Fehler; Übungen von
erkennen über anwenden zu einer offenen Aufgabe (`open-task` mit Checkliste und Musterlösung) am Kapitelende.
Pflichtübung je Seite: eine feste Frage zur Probe. Generiert wird beim Gewichten, Ordnen und Gliedern.

**Je Seite (Einstieg · Wechsel · Ertrag):** Jede Seite hat ihre eigene Streitfrage oder ihren eigenen Text, keine durchgehende Geschichte.

- gliederung: zwei Argumente nach Gewicht ordnen · Regel, Bild, gliedern · eine eigene Gliederung
- einleitung-schluss: welche Einleitung führt hin? · vergleichen, ordnen · drei Bausteine eines Textes
- lineare-schreiben: Schritte dem Fahrplan zuordnen · Muster lesen, schreiben · eigene Erörterung
- muster: zwei Reihenfolgen vergleichen · Bild, ordnen, gliedern · beide Muster erkennen
- abwaegen-schreiben: welcher Schluss wägt ab? · Überleitungen, Schluss, schreiben · eigene dialektische Erörterung
- sichten: stützt das? · Material lesen, zustecken · Belege mit Quelle
- aus-material-schreiben: zitiert oder wiedergegeben? · Beispiel, Material, schreiben · Text aus Material
- zerlegen: These suchen · lesen, markieren, zerlegen · Bauplan des fremden Texts
- absicht: informieren oder überzeugen? · Text, Art, Absicht, Mittel · Absicht belegt
- analyse-schreiben: was fehlt in der Einleitung? · Teile ordnen, Text, schreiben · eigene Analyse
- kommentar: Nachricht oder Meinung? · zerlegen, ordnen, schreiben · eigener Kommentar
- rezension: begründet oder geschwärmt? · vergleichen, schreiben · eigene Rezension
- diskussionsleitung: wo eingreifen? · Szenen, Impulse · eine Zusammenfassung und eine Eröffnung
- debatte: welche Regel wird gebrochen? · Ablauf ordnen, Szenen, schreiben · eigene Eröffnungsrede

**Komponenten:**

- `Argumentbaukasten` (K-10, Kopie E23): neu `dialektik` (Antwort: Reihenfolge; prüft Seite und Gewicht gegen das Muster),
  `zerlegen` (je Teil ein Typ; mehrere gültige Typen je Teil möglich; Signalwort in der Rückmeldung), Feld `quelle`
  (Beleg ohne Quelle: eigene Meldung). Kann freie Texte nicht prüfen.
- `Gliederung` (neu): je Baustein eine Nummer wählen; prüft Einleitung zuerst, Schluss zuletzt, steigendes Gewicht
  (linear) oder das Muster (dialektisch), kein Unterpunkt allein. Kein fertiger Baustein kann Nummern mit diesen Regeln prüfen.
- `Schreibfahrplan`, `SchreibfahrplanAnzeige` (K-01, Kopie E15 mit `zusatz` aus E27/E09).
- `Gespraechsszene` (Kopie E23): neue Fragen zu Leitung und Debattenregeln als Daten.
- Annotierter Text und Markierübung: dünne Hülle um app-templates (K-16).

**Daten:** `src/data/*.yaml` (Streitfragen, Gliederungen, Szenen, Sachtexte in `src/texts/`). Meldungen stehen in den Daten.
**Neues Kapitel:** Ordner mit `chapter.yaml`, Seiten, Eintrag in `app.yaml`; neue Daten in `src/data/`.
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Gliederung (neue Komponente) mit Test und Daten, Argumentbaukasten-Kopie, Seite gliedern/gliederung: Kind gliedert generierte Streitfragen
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Orchestrator: Ja, die anderen Seiten folgen dem Muster. Lineare Erörterung mit Sach- oder W-Fragen, dialektische mit Entscheidungsfragen, dazu eine Zuordnung Frage zu Form; Abweichung vom Issue im PR nennen. recapTitles setzen.
- [x] Kapitel gliedern: Wiederholung, einleitung-schluss, lineare-schreiben (Schreibfahrplan, offene Aufgabe)
- [x] Kapitel dialektisch: Modus dialektik, Seiten muster und abwaegen-schreiben
- [x] Kapitel material: Feld quelle, Wiederholung, sichten, aus-material-schreiben
- [x] Kapitel untersuchen: Modus zerlegen, AnnotatedText, Wiederholung, zerlegen, absicht, analyse-schreiben
- [x] Kapitel urteilen: Wiederholung, kommentar, rezension
- [x] Kapitel leiten: Gespraechsszene, Wiederholung, diskussionsleitung, debatte
<!-- tasks: pages (6 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [x] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [x] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
      Creator: Orchestrator: Danach CI grün melden, dann merge ich (stehendes Ja des Creators).
- [x] (skipped: übernimmt der Orchestrator) Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [x] (skipped: übernimmt der Orchestrator) Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [x] Fill the retrospective.
- [x] (skipped: Plan kommt über einen kleinen PR auf main, kein Push auf main) Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

Commit. Bestanden: Recherche, Plan, Musterseite, Veröffentlichen (bestätigt, PR #1 gemergt). Katalogeintrag beim Orchestrator.

### Creator turns after the plan

Keine direkten. Über den Orchestrator: Musterseite bestätigt (mit Vorgaben zu den Fragearten), Nacharbeit zu den Reihenfolge-Aufgaben, Freigabe zum Veröffentlichen.

### Where I had to guess

- Suchwörter zum Finden der App: selbst gewählt.
- Alle Sachtexte, Materialien, Werke und Personen: selbst erfunden.
- Gewichtsregel: Schwere der Folge vor Zahl der Betroffenen und Beleg.
- Werkzeug-Befund: `lernapps check` kann zwischengespeicherte Testergebnisse nutzen; lokal grün, in der CI rot.
