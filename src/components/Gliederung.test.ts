import { describe, expect, it } from "vite-plus/test";
import { check, generate, reason, solution, wrong, type Props, type Texte, type Thema } from "./Gliederung.ts";

const arg = (id: string, seite: string, gewicht: number) => ({ id, text: id, seite, gewicht, warum: `W ${id}` });
const themen: Thema[] = [1, 2, 3].map((n) => ({
  id: `t${n}`,
  frage: "F?",
  frageProW: "WP?",
  frageContraW: "WC?",
  einleitung: "E",
  schluss: "S",
  argumente: ["pro", "contra"].flatMap((s) => [1, 2, 3].map((g) => arg(`${s}${g}`, s, g))),
}));
const texte = [new Proxy({}, { get: (_, k) => `${String(k)} {nummer}{schwer}{leicht}` }) as Texte];
const props = (muster: Props["muster"]): Props => ({ muster, themen, texte });

describe("Gliederung", () => {
  it.each(["linear", "sanduhr", "reissverschluss"] as const)("%s: Lösung gilt, falsch nicht, 100 seeds", (muster) => {
    for (let seed = 1; seed <= 100; seed++) {
      const task = generate(seed, props(muster));
      expect(generate(seed, props(muster))).toEqual(task);
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
    }
  });

  it("nennt die verletzte Regel", () => {
    const task = generate(1, props("linear"));
    const gut = solution(task);
    const args = task.teile.filter((t) => t.art === "argument").map((t) => t.id);
    const allein = { ...gut, [args[1]!]: "3", [args[2]!]: "2" };
    expect(reason(task, allein, props("linear"))).toContain("falschDoppelt");
    const nurEiner = {
      einleitung: "1",
      hauptteil: "2",
      schluss: "3",
      [args[0]!]: "2.1",
      [args[1]!]: "1",
      [args[2]!]: "2",
    };
    expect(reason(task, nurEiner, props("linear"))).toMatch(/falschDoppelt|falschAllein/);
    const vertauscht = { ...gut, [args[0]!]: gut[args[1]!]!, [args[1]!]: gut[args[0]!]! };
    expect(reason(task, vertauscht, props("linear"))).toContain("falschSteigt");
  });

  it("eine Lücke in den Unterpunkten fällt auf", () => {
    const task = generate(1, props("linear"));
    const gut = solution(task);
    const letzter = Object.entries(gut).find(([, n]) => n === "2.3")!;
    expect(reason(task, { ...gut, [letzter[0]]: "2.4" }, props("linear"))).toContain("falschLuecke");
  });

  it("die Gegenseite in der falschen Hälfte fällt auf", () => {
    const task = generate(2, props("sanduhr"));
    const gut = solution(task);
    const nach = Object.entries(gut).filter(([, n]) => n.startsWith("2."));
    const [a, b] = [nach.find(([, n]) => n === "2.1")!, nach.find(([, n]) => n === "2.3")!];
    const falsch = { ...gut, [a[0]]: b[1], [b[0]]: a[1] };
    expect(reason(task, falsch, props("sanduhr"))).toContain("falschSeiteSanduhr");
  });
});
