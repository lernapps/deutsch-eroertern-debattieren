// Herkunft: nach dem Test in lernapps/deutsch-miteinander-sprechen-und-ueberzeugen (work, d0c5522), mit den Daten
// dieser App.
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import {
  check,
  describe,
  generate,
  reason,
  solution,
  wrong,
  type Props,
  type Regel,
  type Szene,
  type Texte,
} from "./Gespraechsszene.ts";
import leitungYaml from "../data/szenen-leitung.yaml?raw";
import leitungArtenYaml from "../data/arten-leitung.yaml?raw";
import leitungWeiterYaml from "../data/szenen-leitung-weiter.yaml?raw";
import debatteYaml from "../data/szenen-debatte.yaml?raw";
import debatteArtenYaml from "../data/arten-debatte.yaml?raw";
import leitungTexteYaml from "../data/texte-leitung.yaml?raw";
import debatteTexteYaml from "../data/texte-debatte.yaml?raw";

const finden = [
  [parse(leitungYaml) as Szene[], parse(leitungArtenYaml) as Regel[], parse(leitungTexteYaml) as Texte[]],
  [parse(debatteYaml) as Szene[], parse(debatteArtenYaml) as Regel[], parse(debatteTexteYaml) as Texte[]],
] as const;

test("finden: Lösung besteht, falsche Antwort bekommt eine Meldung ohne die Lösung", () => {
  for (const [szenen, regeln, texte] of finden) {
    const props: Props = { modus: "finden", szenen, regeln, texte };
    for (let seed = 1; seed <= 50; seed++) {
      const task = generate(seed, props);
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
      const s = szenen.find((x) => x.id === task.szene)!;
      expect(reason(task, wrong(task), props)).not.toContain(s.zeilen[s.zeile! - 1]!.text);
      expect(describe(task, props).task).toContain(s.zeilen[0]!.text);
    }
  }
});

test("finden: jede Szene kommt dran, die Zeile steht an wechselnder Stelle, jede Art kommt gleich oft vor", () => {
  for (const [szenen, regeln, texte] of finden) {
    const props: Props = { modus: "finden", szenen, regeln, texte };
    expect(new Set(szenen.map((_, i) => generate(i + 1, props).szene)).size).toBe(szenen.length);
    expect(new Set(szenen.map((s) => s.zeile)).size).toBeGreaterThanOrEqual(3);
    for (const r of regeln) expect(szenen.filter((s) => s.regel === r.id)).toHaveLength(szenen.length / regeln.length);
    for (const s of szenen) expect(s.zeilen).toHaveLength(4);
  }
});

test("weiter: drei Sätze und Gründe, der richtige Satz ist nicht immer der längste", () => {
  const szenen = parse(leitungWeiterYaml) as Szene[];
  const props: Props = { modus: "weiter", szenen, texte: parse(leitungTexteYaml) as Texte[] };
  for (let seed = 1; seed <= 50; seed++) {
    const task = generate(seed, props);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
  }
  const laengste = szenen.filter((s) => s.saetze![0]!.length === Math.max(...s.saetze!.map((x) => x.length)));
  expect(laengste.length).toBeLessThan(szenen.length);
});
