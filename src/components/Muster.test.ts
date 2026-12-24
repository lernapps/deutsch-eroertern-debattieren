import { describe, expect, it } from "vite-plus/test";
import { bruch, ordnen, type Stueck } from "./Muster.ts";

const s = (seite: string, gewicht: number): Stueck => ({ seite, gewicht });

describe("Muster", () => {
  it("linear: gleiche Gewichte dürfen tauschen, fallende nicht", () => {
    expect(bruch([s("pro", 1), s("pro", 2), s("pro", 2)], "linear", "pro")).toBeUndefined();
    expect(bruch([s("pro", 2), s("pro", 1)], "linear", "pro")).toEqual({ grund: "steigt", stelle: 1, vorher: 0 });
  });
  it("sanduhr: Gegenseite fallend, eigene steigend", () => {
    const richtig = [s("contra", 3), s("contra", 1), s("pro", 1), s("pro", 3)];
    expect(bruch(richtig, "sanduhr", "pro")).toBeUndefined();
    expect(bruch([richtig[1]!, richtig[0]!, richtig[2]!, richtig[3]!], "sanduhr", "pro")?.grund).toBe("faellt");
    expect(bruch([richtig[0]!, richtig[2]!, richtig[1]!, richtig[3]!], "sanduhr", "pro")?.grund).toBe("seite");
  });
  it("reissverschluss: Gegenseite beginnt, eigene endet, je Seite steigend", () => {
    const richtig = [s("contra", 1), s("pro", 1), s("contra", 2), s("pro", 3)];
    expect(bruch(richtig, "reissverschluss", "pro")).toBeUndefined();
    expect(bruch([richtig[1]!, richtig[0]!, richtig[3]!, richtig[2]!], "reissverschluss", "pro")?.grund).toBe("seite");
    expect(bruch([richtig[2]!, richtig[1]!, richtig[0]!, richtig[3]!], "reissverschluss", "pro")?.grund).toBe("steigt");
  });
  it("ordnen liefert für jedes Muster eine passende Reihenfolge", () => {
    const stuecke = [s("pro", 3), s("contra", 1), s("pro", 1), s("contra", 2)];
    for (const muster of ["sanduhr", "reissverschluss"] as const) {
      expect(bruch(ordnen(stuecke, muster, "pro"), muster, "pro")).toBeUndefined();
    }
  });
});
