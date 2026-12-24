// Gemeinsame Prüfung einer Reihenfolge von Argumenten für Argumentbaukasten (Modus dialektik) und Gliederung.
// linear: steigend. sanduhr: erst die Gegenseite vom stärksten zum schwächsten, dann die eigene vom schwächsten zum
// stärksten. reissverschluss: Gegenseite und eigene Seite wechseln ab, die Gegenseite beginnt, je Seite steigend.

export type Muster = "linear" | "sanduhr" | "reissverschluss";

export interface Stueck {
  seite?: string;
  gewicht?: number;
}

export type Bruch =
  | { grund: "steigt"; stelle: number; vorher: number }
  | { grund: "faellt"; stelle: number; vorher: number }
  | { grund: "seite"; stelle: number };

const gew = (s: Stueck) => s.gewicht ?? 1;

/** Die erste Stelle, an der `reihe` vom Muster abweicht; `undefined`, wenn sie passt. */
export function bruch(reihe: readonly Stueck[], muster: Muster, eigen: string): Bruch | undefined {
  if (muster === "linear") {
    const i = reihe.findIndex((s, k) => k > 0 && gew(reihe[k - 1]!) > gew(s));
    return i < 0 ? undefined : { grund: "steigt", stelle: i, vorher: i - 1 };
  }
  if (muster === "sanduhr") {
    const gegenZahl = reihe.filter((s) => s.seite !== eigen).length;
    for (let i = 0; i < reihe.length; i++) {
      const s = reihe[i]!;
      if ((s.seite === eigen) !== i >= gegenZahl) return { grund: "seite", stelle: i };
      if (i === 0 || i === gegenZahl) continue;
      const v = reihe[i - 1]!;
      if (i < gegenZahl && gew(v) < gew(s)) return { grund: "faellt", stelle: i, vorher: i - 1 };
      if (i > gegenZahl && gew(v) > gew(s)) return { grund: "steigt", stelle: i, vorher: i - 1 };
    }
    return undefined;
  }
  for (let i = 0; i < reihe.length; i++) {
    const s = reihe[i]!;
    if ((s.seite === eigen) !== (i % 2 === 1)) return { grund: "seite", stelle: i };
    if (i >= 2 && gew(reihe[i - 2]!) > gew(s)) return { grund: "steigt", stelle: i, vorher: i - 2 };
  }
  return undefined;
}

/** Eine richtige Reihenfolge; `reihe` bleibt bei gleichen Gewichten in ihrer Folge. */
export function ordnen<T extends Stueck>(stuecke: readonly T[], muster: Muster, eigen: string): T[] {
  const auf = [...stuecke].sort((a, b) => gew(a) - gew(b));
  if (muster === "linear") return auf;
  const eigene = auf.filter((s) => s.seite === eigen);
  const gegen = auf.filter((s) => s.seite !== eigen);
  if (muster === "sanduhr") return [...gegen.reverse(), ...eigene];
  return eigene.flatMap((e, i) => (gegen[i] === undefined ? [e] : [gegen[i]!, e]));
}
