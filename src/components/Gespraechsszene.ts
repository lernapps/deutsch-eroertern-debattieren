// Herkunft: kopiert aus lernapps/deutsch-miteinander-sprechen-und-ueberzeugen (Branch work, Commit d0c5522),
// geändert: die wählbaren Einträge sind nicht nur Gesprächsregeln, sondern auch Arten eines Beitrags (about-Text).
// Gespraechsszene (eigene Komponente dieses Explainers, lernapps/apps#1483): ein kurzes Gespräch in Sprechblasen.
// Modus finden: die passende Sprechblase antippen und, wenn Regeln zur Wahl stehen, die Regel dazu. Modus weiter:
// den nächsten Satz wählen und begründen, warum er hilft. Alle Texte für Kinder kommen aus Daten.

import { fuellen, mischen, zufall } from "./Zufall.ts";

export interface Zeile {
  wer: string;
  text: string;
}

export interface Szene {
  /** @verbatim */
  id: string;
  /** Was die Aufgabe fragt, zum Beispiel „Wo wird eine Gesprächsregel verletzt?“. */
  frage: string;
  zeilen: Zeile[];
  /** finden: die Nummer der richtigen Zeile, ab 1. */
  zeile?: number;
  /** finden: die Regel, um die es geht. @verbatim */
  regel?: string;
  /** finden: eine zweite Regel, die auch gilt. @verbatim */
  auch?: string;
  /** Hinweis bei falscher Sprechblase, ohne die Lösung. */
  hinweis: string;
  /** weiter: drei Sätze, der erste ist richtig. */
  saetze?: string[];
  /** weiter: drei Begründungen, die erste ist richtig. */
  gruende?: string[];
}

export interface Regel {
  /** @verbatim */
  id: string;
  name: string;
}

export interface Texte {
  regelFrage: string;
  satzFrage: string;
  grundFrage: string;
  gewaehlt: string;
  unbeantwortet: string;
  falschZeile: string;
  falschRegel: string;
  falschSatz: string;
  falschGrund: string;
}

export interface Props {
  modus: "finden" | "weiter";
  szenen: Szene[];
  /** finden: die Regeln zur Wahl (fehlen sie, zählt nur die Sprechblase). */
  regeln?: Regel[] | undefined;
  texte: Texte[];
}

export interface Task {
  modus: "finden" | "weiter";
  szene: string;
  zeile?: number;
  regel?: string;
  auch?: string;
  /** weiter: die Reihenfolge der Sätze und Begründungen (Indizes in die Daten). */
  saetze?: number[];
  gruende?: number[];
}

/** finden: {zeile, regel}; weiter: {satz, grund} (Indizes in die Daten). */
export type Answer = { zeile?: number; regel?: string; satz?: number; grund?: number };

export const szeneVon = (props: Props, id: string) => props.szenen.find((s) => s.id === id)!;
const textVon = (props: Props) => props.texte[0] as Texte;

/** Ein seed läuft alle Szenen in gemischter Reihenfolge durch, bevor sich eine wiederholt. */
export function generate(seed: number, props: Props): Task {
  const n = props.szenen.length;
  const runde = Math.floor((seed - 1) / n);
  const reihe = mischen(props.szenen, zufall(runde + 7));
  const s = reihe[(seed - 1) % n] as Szene;
  const next = zufall(seed);
  if (props.modus === "weiter") {
    const indizes = (k: number) => mischen([...Array(k).keys()], next);
    return { modus: "weiter", szene: s.id, saetze: indizes(s.saetze!.length), gruende: indizes(s.gruende!.length) };
  }
  const task: Task = { modus: "finden", szene: s.id, zeile: s.zeile! };
  if (props.regeln !== undefined && s.regel !== undefined) {
    task.regel = s.regel;
    if (s.auch !== undefined) task.auch = s.auch;
  }
  return task;
}

const vollstaendig = (task: Task, a: Answer) =>
  task.modus === "weiter"
    ? a.satz !== undefined && a.grund !== undefined
    : a.zeile !== undefined && (task.regel === undefined || a.regel !== undefined);

export function check(task: Task, answer: Answer | undefined): boolean {
  if (answer === undefined || answer === null || !vollstaendig(task, answer)) return false;
  if (task.modus === "weiter") return answer.satz === 0 && answer.grund === 0;
  return answer.zeile === task.zeile && passt(task, answer.regel);
}

const passt = (task: Task, regel: string | undefined) =>
  task.regel === undefined || regel === task.regel || (regel !== undefined && regel === task.auch);

export function solution(task: Task): Answer {
  if (task.modus === "weiter") return { satz: 0, grund: 0 };
  return task.regel === undefined ? { zeile: task.zeile! } : { zeile: task.zeile!, regel: task.regel };
}

export function wrong(task: Task): Answer {
  if (task.modus === "weiter") return { satz: 1, grund: 0 };
  return { ...solution(task), zeile: task.zeile === 1 ? 2 : 1 };
}

export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (answer === undefined || answer === null || !vollstaendig(task, answer)) return undefined;
  const t = textVon(props);
  const s = szeneVon(props, task.szene);
  if (task.modus === "weiter") {
    if (answer.satz !== 0) return fuellen(t.falschSatz, { hinweis: s.hinweis });
    return answer.grund !== 0 ? t.falschGrund : undefined;
  }
  if (answer.zeile !== task.zeile) return fuellen(t.falschZeile, { hinweis: s.hinweis });
  if (!passt(task, answer.regel)) {
    return fuellen(t.falschRegel, { wer: s.zeilen[task.zeile! - 1]!.wer });
  }
  return undefined;
}

export function unanswered(props: Props, _lang?: string): string {
  return textVon(props).unbeantwortet;
}

export function describe(task: Task, props: Props, _lang?: string): { task: string; solution: string } {
  const t = textVon(props);
  const s = szeneVon(props, task.szene);
  const gespraech = s.zeilen.map((z) => `- ${z.wer}: „${z.text}“`);
  if (task.modus === "weiter") {
    return {
      task: [
        s.frage,
        "",
        ...gespraech,
        "",
        t.satzFrage,
        "",
        ...task.saetze!.map((i) => `- ${s.saetze![i]}`),
        "",
        t.grundFrage,
        "",
        ...task.gruende!.map((i) => `- ${s.gruende![i]}`),
      ].join("\n"),
      solution: `${s.saetze![0]} ${s.gruende![0]}`,
    };
  }
  const regel = task.regel === undefined ? "" : ` (${props.regeln!.find((r) => r.id === task.regel)!.name})`;
  const z = s.zeilen[task.zeile! - 1]!;
  const auswahl = task.regel === undefined ? [] : ["", t.regelFrage, "", ...props.regeln!.map((r) => `- ${r.name}`)];
  return {
    task: [s.frage, "", ...gespraech, ...auswahl].join("\n"),
    solution: `${z.wer}: „${z.text}“${regel}`,
  };
}

export const about = {
  task: "Ein kurzes Gespräch steht in Sprechblasen. Das Kind tippt die Sprechblase an, die die Frage beantwortet, und wählt, was die Person darin tut, oder es wählt den nächsten Satz und eine Begründung. Dann drückt es „Prüfen“.",
  answer: "Eine Sprechblase und eine Art des Beitrags, oder ein Satz und eine Begründung.",
  correct: "Richtig sind die Sprechblase und die Art der Szene oder der lösende Satz mit seiner Begründung.",
  mistakes: [
    "Eine andere Sprechblase gewählt, die höflich oder auffällig klingt.",
    "Die richtige Stelle gefunden, aber die Art verwechselt, zum Beispiel „Ausweg“ statt „wiegt weniger“.",
  ],
};
