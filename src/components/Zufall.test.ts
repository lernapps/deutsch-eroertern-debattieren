// Die richtige Antwort steht nicht immer an derselben Stelle (lernapps/apps#488, Nachtrag 5). Die Laufzeit mischt die
// Antworten je Frage-Kennung in fester Reihenfolge; hier wird gezählt, an welcher angezeigten Stelle die richtige steht.
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import { choiceOrder } from "../../node_modules/@lernapps/app-templates/runtime/shared/questions/question.ts";

interface Block {
  type: string;
  id?: string;
  blocks?: Block[];
  options?: { correct: boolean; text: string }[];
}

const seiten = import.meta.glob<string>("../*/*.yaml", { query: "?raw", import: "default", eager: true });

const alle = (bloecke: Block[]): Block[] => bloecke.flatMap((b) => [b, ...alle(b.blocks ?? [])]);

const fragen = Object.values(seiten)
  .flatMap((text) => alle((parse(text) as { blocks?: Block[] }).blocks ?? []))
  .filter((b) => b.type === "single-choice");

test("jede Einfachauswahl hat drei Antworten, genau eine richtig", () => {
  expect(fragen.length).toBeGreaterThan(0);
  for (const f of fragen) {
    expect(f.options?.length, f.id).toBe(3);
    expect(f.options?.filter((o) => o.correct).length, f.id).toBe(1);
  }
});

test("die richtige Antwort verteilt sich auf alle drei angezeigten Stellen", () => {
  const stellen = [0, 0, 0];
  for (const f of fragen) {
    const reihenfolge = choiceOrder(f.options!.length, f.id!);
    const stelle = reihenfolge.findIndex((i) => f.options![i]!.correct);
    stellen[stelle] = (stellen[stelle] ?? 0) + 1;
  }
  // erst ab acht Fragen aussagekräftig
  if (fragen.length >= 8) for (const anzahl of stellen) expect(anzahl / fragen.length).toBeGreaterThanOrEqual(0.25);
});

test("die richtige Antwort ist nicht an der Länge zu erkennen", () => {
  const laengste = fragen.filter((f) => {
    const richtig = f.options!.find((o) => o.correct)!;
    return f.options!.every((o) => o === richtig || o.text.length < richtig.text.length);
  });
  if (fragen.length >= 8) expect(laengste.length / fragen.length).toBeLessThanOrEqual(0.4);
});
