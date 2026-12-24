// Numerische Gliederung (eigene Komponente dieses Explainers, lernapps/apps#1504): Das Kind gibt jedem Baustein eine
// Nummer. 1 ist die Einleitung, 2 der Hauptteil, 2.1 bis 2.n sind die Argumente, 3 ist der Schluss. Geprüft wird: kein
// Nummer doppelt, kein Unterpunkt allein, Reihenfolge der Teile und die Ordnung der Argumente nach dem Muster.
// Alle Texte für Kinder kommen aus den Props (src/data/gliederung-texte.yaml).

import { bruch, ordnen, type Muster } from "./Muster.ts";
import { fuellen, mischen, zufall } from "./Zufall.ts";

export interface Argument {
  /** @verbatim */
  id: string;
  text: string;
  /** pro oder contra @verbatim */
  seite: string;
  /** 1 leicht, 2 mittel, 3 schwer */
  gewicht: number;
  /** Warum es so schwer wiegt, für die Rückmeldung. */
  warum: string;
}

export interface Thema {
  /** @verbatim */
  id: string;
  /** Entscheidungsfrage für die dialektische Gliederung. */
  frage: string;
  /** W-Frage, die nur die Pro-Seite beantwortet (lineare Gliederung). */
  frageProW: string;
  /** W-Frage, die nur die Contra-Seite beantwortet. */
  frageContraW: string;
  einleitung: string;
  schluss: string;
  argumente: Argument[];
}

export interface Texte {
  aufgabeLinear: string;
  aufgabeSanduhr: string;
  aufgabeReissverschluss: string;
  hauptteil: string;
  nummer: string;
  waehle: string;
  vorschau: string;
  gewicht1: string;
  gewicht2: string;
  gewicht3: string;
  seitePro: string;
  seiteContra: string;
  unbeantwortet: string;
  falschDoppelt: string;
  falschAllein: string;
  falschLuecke: string;
  falschEinleitung: string;
  falschSchluss: string;
  falschHauptteil: string;
  falschArgument: string;
  falschSteigt: string;
  falschFaellt: string;
  falschSeiteSanduhr: string;
  falschSeiteReissverschluss: string;
}

export interface Props {
  /** linear, sanduhr oder reissverschluss @verbatim */
  muster: Muster;
  themen: Thema[];
  /** Feste Streitfrage, sonst nach dem seed. @verbatim */
  thema?: string | undefined;
  /** Argumente je Seite: linear so viele, sonst je Seite. */
  anzahl?: number | undefined;
  /** Das Gewicht steht neben dem Argument; sonst schätzt das Kind. */
  gewichtZeigen?: boolean | undefined;
  texte: Texte[];
}

export interface Teil {
  id: string;
  art: "einleitung" | "hauptteil" | "argument" | "schluss";
  text: string;
  seite?: string;
  gewicht?: number;
  warum?: string;
}

export interface Task {
  muster: Muster;
  frage: string;
  /** Die eigene Seite (bei linear die Seite aller Argumente). */
  seite: string;
  teile: Teil[];
  nummern: string[];
}

export type Answer = Record<string, string>;

const textVon = (props: Props): Texte => props.texte[0] as Texte;

const andere = (seite: string) => (seite === "pro" ? "contra" : "pro");

/** Je Gewicht zuerst eines, dann auffüllen: So hat jede Aufgabe eine Richtung. */
function auswahl(pool: readonly Argument[], n: number): Argument[] {
  const erste = [1, 2, 3].map((g) => pool.find((a) => a.gewicht === g)).filter((a) => a !== undefined);
  return [...erste, ...pool.filter((a) => !erste.includes(a))].slice(0, n);
}

export function generate(seed: number, props: Props): Task {
  const next = zufall(seed);
  const reihe = mischen(props.themen, zufall(Math.floor((seed - 1) / props.themen.length) + 5));
  const thema =
    (props.thema === undefined ? undefined : props.themen.find((t) => t.id === props.thema)) ??
    reihe[(seed - 1) % reihe.length]!;
  const seite = next() < 0.5 ? "pro" : "contra";
  const n = props.anzahl ?? (props.muster === "linear" ? 3 : 2);
  const pool = (s: string) =>
    mischen(
      thema.argumente.filter((a) => a.seite === s),
      next,
    );
  const args =
    props.muster === "linear"
      ? auswahl(pool(seite), n)
      : [...auswahl(pool(seite), n), ...auswahl(pool(andere(seite)), n)];
  const teile: Teil[] = [
    { id: "einleitung", art: "einleitung", text: thema.einleitung },
    { id: "hauptteil", art: "hauptteil", text: textVon(props).hauptteil },
    { id: "schluss", art: "schluss", text: thema.schluss },
    ...args.map((a): Teil => ({ ...a, art: "argument" })),
  ];
  // eine Nummer mehr als nötig, damit die Zahl der Felder die Form nicht verrät
  const nummern = ["1", "2", ...args.map((_, i) => `2.${i + 1}`), `2.${args.length + 1}`, "3", "4"];
  const frage = props.muster !== "linear" ? thema.frage : seite === "pro" ? thema.frageProW : thema.frageContraW;
  return { muster: props.muster, frage, seite, teile: mischen(teile, next), nummern };
}

const argumenteVon = (task: Task) => task.teile.filter((t) => t.art === "argument");

const vollstaendig = (task: Task, answer: Answer) => task.teile.every((t) => answer[t.id] !== undefined);

/** Ein zitierter Satz verliert seinen Schlusspunkt, weil der Trägersatz weitergeht. */
const ohnePunkt = (s: string) => s.replace(/\.$/, "");

type Fehler = { schluessel: keyof Texte; werte: Record<string, string | number> };

/** Der erste Fehler der Antwort; `undefined`, wenn die Gliederung stimmt. */
export function fehler(task: Task, answer: Answer): Fehler | undefined {
  const nummern = task.teile.map((t) => answer[t.id] ?? "");
  const doppelt = nummern.find((n, i) => nummern.indexOf(n) !== i);
  const unter = nummern.filter((n) => n.startsWith("2."));
  if (doppelt !== undefined) return { schluessel: "falschDoppelt", werte: { nummer: doppelt } };
  if (unter.length === 1) return { schluessel: "falschAllein", werte: { nummer: unter[0]! } };
  if (answer["einleitung"] !== "1") return { schluessel: "falschEinleitung", werte: {} };
  if (answer["schluss"] !== "3") return { schluessel: "falschSchluss", werte: {} };
  if (answer["hauptteil"] !== "2") return { schluessel: "falschHauptteil", werte: {} };
  const args = argumenteVon(task);
  const nichtUnter = args.find((a) => !(answer[a.id] ?? "").startsWith("2."));
  if (nichtUnter !== undefined) return { schluessel: "falschArgument", werte: { text: ohnePunkt(nichtUnter.text) } };
  const soll = args.map((_, i) => `2.${i + 1}`);
  if (!soll.every((n) => unter.includes(n))) return { schluessel: "falschLuecke", werte: {} };
  const reihe = [...args].sort((a, b) => Number(answer[a.id]!.slice(2)) - Number(answer[b.id]!.slice(2)));
  const b = bruch(reihe, task.muster, task.seite);
  if (b === undefined) return undefined;
  const hier = reihe[b.stelle]!;
  const nummer = answer[hier.id]!;
  if (b.grund === "seite") {
    const schluessel = task.muster === "sanduhr" ? "falschSeiteSanduhr" : "falschSeiteReissverschluss";
    return { schluessel, werte: { nummer, text: ohnePunkt(hier.text) } };
  }
  const davor = reihe[b.vorher]!;
  const [schwer, leicht] = b.grund === "steigt" ? [davor, hier] : [hier, davor];
  return {
    schluessel: b.grund === "steigt" ? "falschSteigt" : "falschFaellt",
    werte: { schwer: ohnePunkt(schwer.text), leicht: ohnePunkt(leicht.text), warum: schwer.warum ?? "" },
  };
}

export function check(task: Task, answer: Answer | undefined): boolean {
  if (answer === undefined || answer === null || !vollstaendig(task, answer)) return false;
  return fehler(task, answer) === undefined;
}

export function solution(task: Task): Answer {
  const antwort: Answer = { einleitung: "1", hauptteil: "2", schluss: "3" };
  ordnen(argumenteVon(task), task.muster, task.seite).forEach((a, i) => (antwort[a.id] = `2.${i + 1}`));
  return antwort;
}

export function wrong(task: Task): Answer {
  const antwort = solution(task);
  [antwort["einleitung"], antwort["schluss"]] = ["3", "1"];
  return antwort;
}

export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (answer === undefined || answer === null || !vollstaendig(task, answer)) return undefined;
  const f = fehler(task, answer);
  return f === undefined ? undefined : fuellen(textVon(props)[f.schluessel], f.werte);
}

export function unanswered(props: Props, _lang?: string): string {
  return textVon(props).unbeantwortet;
}

export function aufgabenText(task: Task, props: Props): string {
  const t = textVon(props);
  const vorlage =
    task.muster === "linear"
      ? t.aufgabeLinear
      : task.muster === "sanduhr"
        ? t.aufgabeSanduhr
        : t.aufgabeReissverschluss;
  return fuellen(vorlage, { frage: task.frage, seite: task.seite === "pro" ? t.seitePro : t.seiteContra });
}

export const gewichtName = (t: Texte, g: number | undefined) =>
  g === 1 ? t.gewicht1 : g === 2 ? t.gewicht2 : t.gewicht3;

/** Die Zeile eines Teils: Text, bei Argumenten die Seite (dialektisch) und, wenn gezeigt, das Gewicht. */
export function zeile(task: Task, teil: Teil, props: Props): string {
  const t = textVon(props);
  if (teil.art !== "argument") return teil.text;
  const zusatz = [
    task.muster === "linear" ? "" : teil.seite === "pro" ? t.seitePro : t.seiteContra,
    props.gewichtZeigen === true ? gewichtName(t, teil.gewicht) : "",
  ].filter((z) => z !== "");
  return zusatz.length === 0 ? teil.text : `${teil.text} (${zusatz.join(", ")})`;
}

export function describe(task: Task, props: Props, _lang?: string): { task: string; solution: string } {
  const loesung = solution(task);
  const sortiert = [...task.teile].sort((a, b) =>
    loesung[a.id]!.localeCompare(loesung[b.id]!, "de", { numeric: true }),
  );
  return {
    task: [aufgabenText(task, props), "", ...task.teile.map((t) => `- ${zeile(task, t, props)}`)].join("\n"),
    solution: sortiert.map((t) => `- ${loesung[t.id]} ${t.text}`).join("\n"),
  };
}

export const about = {
  task: "Gliederung: Zu einer Streitfrage gibt das Kind Einleitung, Hauptteil, Argumenten und Schluss eine Nummer (1, 2, 2.1, 2.2, 3). Dann drückt es „Prüfen“.",
  answer: "Zu jedem Baustein eine Nummer.",
  correct:
    "1 Einleitung, 2 Hauptteil mit den Argumenten als 2.1, 2.2, …, 3 Schluss. Die Argumente stehen nach dem verlangten Muster: linear steigend, Sanduhr oder Reißverschluss.",
  mistakes: [
    "Ein Unterpunkt steht allein oder eine Nummer ist doppelt.",
    "Das stärkste Argument steht zuerst.",
    "Beim dialektischen Muster steht ein Argument auf der falschen Seite der Reihe.",
  ],
};
