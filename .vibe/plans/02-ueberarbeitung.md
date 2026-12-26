---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, as in the app's first plan. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs of this increment, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: { checks-pass: 1 }
---

# Increment: ueberarbeitung

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-12-26. Explore, Plan, Code, Commit.*

## Goal

Jede Inhaltsseite sagt, wozu sie da ist, erklärt einen Fund in einem Gedankengang und endet, wo sie eine offene Aufgabe hat, mit Lage, Adressat, Material und inhaltlicher Checkliste (Nachtrag 7).

## Key decisions

- Branch `ueberarbeitung` statt `increment/02-…`: Auftrag des Orchestrators.
- Keine neuen Bausteine, Komponenten oder Fakten; Übungen und geprüfte Texte bleiben, soweit sie Nachtrag 7 erfüllen.
- Alle 14 Inhaltsseiten umbauen, die 5 Wiederholungsseiten lassen.
- Keine Klassenstufe in Lerntexten: „9b“, „Klasse 9/10“ in Szenen, Texten und Lösungen ersetzen, Zeilenzählung bleibt.
- `scope` bleibt wie in Version 1 (app.yaml und je Seite).

## Notes

**Bestand** (alle Seiten im Quelltext gelesen): bei allen 14 fehlt das Wozu aus einer Lage des Kindes; Tabelle, Merke und
Beispiel sagen oft dasselbe; offene Aufgaben haben meist weder Adressat noch Material, die Checklisten prüfen die Form;
zwei Zuordnungen verraten die Lösung (material/sichten, gliedern/einleitung-schluss); Klassenstufen stehen in Lerntexten.

**Aufbau je Seite:** erster Absatz knüpft an und nennt die Lage → Fund → Erklärung im Fließtext mit höchstens einem Merksatz
(Schreibfahrplan und Muster-Bilder bleiben) → Übungen → offene Aufgabe.

**Kategorien:** zerlegen: eine Ebene „Was tut der Satz für die These?“ (ist sie, stützt, widerspricht, antwortet, stützt
nicht: Information oder Druck). absicht: „Worauf stützt sich der Satz?“; dass ein Text überzeugen und appellieren kann, ist
Thema der Erklärung.

**Offene Aufgaben (Lage · Material · Urteil):**
1. gliederung: Schulleitung fragt nach der Bibliothek; Notizzettel mit Gegenargument, Doppelgänger, Beleg.
2. einleitung-schluss: Entwurf einer Mitschülerin mit Urteil vorn und neuem Argument hinten reparieren.
3. lineare-schreiben: an den Förderverein, Bücherecke; Notizen, eine gehört nicht hinein (ersetzt zwei Aufgaben).
4. abwaegen-schreiben: an die Schulkonferenz, Sportstunde; Elternbrief, Lehrkraft, Zählung.
5. aus-material: Antwort an ein Mitglied („Es gibt doch den Kiosk“), Materialpaket N1–N5.
6. zerlegen: neuer Kurztext, Freundin hält ihn für bewiesen (Beispiel statt Beleg, Druck).
7. absicht: Aushang, den jemand für bloße Information hält.
8. analyse: „Hitzefrei“ für jemanden, der den Text nicht kennt.
9. kommentar: Meldung plus zwei Stimmen, Schülerzeitung.
10. rezension: Notizzettel zu einem erfundenen Buch mit Spoiler und unbegründetem Urteil.
11. leitung: stockende Runde mit Angriff; Eröffnung, Reaktion, Zusammenfassung.
12. debatte: Eröffnungsrede der Gegenseite beantworten, Schlussrede.
muster und sichten haben keine offene Aufgabe (Kapitelende ist die Folgeseite).

## Explore

<!--
- All content questions belong here; Plan maps the answers onto the app. Ask; write no code.
- Skip what earlier answers or the app already tell. At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Read the README of the archetype's template (its path is in skill `lernapps-app`): what the app can do now.
      Tell the creator what is new, if it matters for this increment.
- [x] Load the content guide `.agents/skills/app-content/SKILL.md` and read the earlier plans in `.vibe/plans/`: what
      the app teaches, how its content is made, what is open.
- [x] Interview, one topic per question, the creator's words under "Answers": which competencies, chapters or rounds,
      for which school years; hurdles and examples; the amount; any change of look and feel or of terms. No answer:
      ask once more, then write your assumption with "(guess)".
- [x] Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] (skipped: keine neuen Inhalte oder Fakten, nur Umbau) Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Orchestrator: Ja zu Recherche und Plan. Klassenstufen in Lerntexten alle raus, durch Namen oder „eure Klasse“ ersetzen. Weiter bis Fertig ohne Zwischenstopp.

### Answers

- Auftrag des Orchestrators: „Überarbeite ‚Erörtern und debattieren‘ … nach Nachtrag 7“; Umfang, Aussehen und Begriffe bleiben.

## Plan

<!--
- Map the new content onto the app with the guide's patterns. The creator confirms the plan in one read.
- After the yes you work on your own.
-->

### Tasks

- [x] Load skill `lernapps-content-growth`. Add the tasks of Code as slices, one per competency, in the guide's
      order, one call each: `npx --no -- lernapps plan add --at slices "<task>"`. Say in each which sub-agent may
      write it in parallel, if any.
- [x] Write "Content method": the guide's patterns, figures and components per slice. Anything new: map it as skill
      `lernapps-explainer-design` says, and say why the guide's patterns do not fit.
- [x] (skipped: keine neue Komponente oder Übungsart) Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator: Ja zu Recherche und Plan. Weiter bis Fertig ohne Zwischenstopp.

### Content method

Muster des Leitfadens bleiben (Komponenten, Daten, Fragen). Neu nur im Seitenaufbau: erster Absatz (Anschluss, Lage),
Fund, eine Fließtext-Erklärung mit höchstens einem Merksatz, offene Aufgabe mit Lage, Material und inhaltlicher
Checkliste (siehe „Notes“). Sie ersetzen Tabellen und Merke-Boxen, die dasselbe doppelt sagten.

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] (skipped: Update macht der Updater-PR, bleibt liegen (Auftrag)) Load skill `lernapps-explainer` and the content guide.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Gliedern: gliederung, einleitung-schluss, lineare-schreiben nach Nachtrag 7
- [x] Dialektisch: muster, abwaegen-schreiben nach Nachtrag 7
- [x] Gliedern: gliederung, einleitung-schluss, lineare-schreiben nach Nachtrag 7 (oben versehentlich vor der Arbeit abgehakt)
- [x] Material: sichten, aus-material-schreiben nach Nachtrag 7
- [x] Untersuchen: zerlegen, absicht, analyse-schreiben nach Nachtrag 7, Klassenstufen aus Texten
- [x] Urteilen: kommentar, rezension nach Nachtrag 7
- [x] Leiten: diskussionsleitung, debatte nach Nachtrag 7, Klassenstufe aus Szene; Startseite
<!-- tasks: slices (6 added): one per competency, as written in Plan -->
- [x] A new pattern: load skill `lernapps-learner-check`, do its learner check on the page. Fix what it finds.
- [x] Do the learner check of skill `lernapps-learner-check` on each new or changed chapter or round, with its
      whole-app brief. Fix what it finds.
- [x] (skipped: keine neue Art von Übung) A new pattern: do the subject check of skill `lernapps-learner-check` on the page. Fix what it finds.
- [x] **Checkpoint:** the pattern page, after the first slice. Show it to the creator. A new pattern: ask whether
      the others may follow it, and wait.
      Creator: Orchestrator: Weiter bis „Fertig“ ohne Zwischenstopp.
- [x] Update the content guide so that it describes the app as it is now (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every changed screen, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.

## Commit

<!--
- Publish with the creator's yes. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
-->

### Tasks

- [x] If pages or exercises changed, load skill `lernapps-explainer-self-assessment` and update the self-assessment
      as it says. Commit.
- [x] Load skill `lernapps-github`. Push the branch, open the preview pull request and see its checks to green, as it
      says.
- [x] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
      Creator: Orchestrator: Gemergt (PR #4). Creator: „guck Dir die PRs an und merge, wenn es für Dich schlüssig ist“.
- [x] (skipped: Merge macht der Orchestrator) Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [x] (skipped: entry unchanged) The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [x] Fill the retrospective.
- [x] (skipped: Plan kommt mit dem Abschluss-PR auf main, kein Push auf main) Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [x] (skipped: entry unchanged) The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [x] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
      Creator: Orchestrator: Gemergt (PR #4). Creator: „guck Dir die PRs an und merge, wenn es für Dich schlüssig ist“.
- [x] (skipped: kein Push auf main) If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

Commit; Recherche und Plan vom Orchestrator bestätigt, PR #4 gemergt und online. Danach Abschluss-PR (Auswahlfragen, Glossar).

### Creator turns after the plan

Keine direkten. Über den Orchestrator: Ja zum Plan (keine Klassenstufen), Merge und Auftrag für den Abschluss-PR.

### Where I had to guess

- Gewichtsstufe „mittel“ und „Lernen“ als schweres Gewicht: an die Daten der Übungen angeglichen.
- Welche Auswahlfragen „leicht“ sind und welche Fachwörter ins Glossar gehören: selbst gewählt.
- Offen: Meldung und Kommentar zum Hallenbad stehen in einem Block.
- Hinweis `explainer-text-load` auf gliedern/gliederung bleibt.
