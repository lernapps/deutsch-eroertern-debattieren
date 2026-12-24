// Herkunft: nach dem Test des K-10 Argumentationsbaukastens (lernapps/deutsch-argumentieren-und-diskutieren, main,
// 9bdca9d), mit den Daten dieser App und nur für die hier genutzten Modi stecken, dialektik und zerlegen.
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import dialektikYaml from "../data/dialektik-fragen.yaml?raw";
import materialYaml from "../data/material-fragen.yaml?raw";
import fremdYaml from "../data/fremdtexte.yaml?raw";
import texteYaml from "../data/baukasten-texte.yaml?raw";
import {
  check,
  describe,
  generate,
  reason,
  solution,
  wrong,
  type Props,
  type Streitfrage,
} from "./Argumentbaukasten.ts";

const texte = parse(texteYaml) as Props["texte"];
const dialektik = parse(dialektikYaml) as Streitfrage[];
const material = parse(materialYaml) as Streitfrage[];
const fremdtexte = parse(fremdYaml) as NonNullable<Props["fremdtexte"]>;
const seeds = Array.from({ length: 200 }, (_, i) => i + 1);

const rund = (p: Props) => {
  for (const seed of seeds) {
    const task = generate(seed, p);
    expect(task).toEqual(generate(seed, p));
    expect(new Set(task.karten.map((b) => b.id)).size).toBe(task.karten.length);
    expect(check(task, solution(task)), `seed ${seed}`).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    expect(reason(task, wrong(task), p)).toBeTruthy();
    expect(describe(task, p).task).not.toContain("{");
  }
};

test("dialektik: beide Muster, Lösung besteht, falsche Antwort bekommt eine Meldung", () => {
  for (const muster of ["sanduhr", "reissverschluss"] as const)
    for (const anzahl of [2, 3]) rund({ modus: "dialektik", muster, anzahl, streitfragen: dialektik, texte });
});

test("stecken mit Quellenpflicht: ein Beleg ohne Quelle gilt nicht", () => {
  const p: Props = { modus: "stecken", streitfragen: material, quellePflicht: true, seiteVorgeben: true, texte };
  rund(p);
  for (const seed of seeds) {
    const task = generate(seed, p);
    const ohne = task.karten.find(
      (b) => b.typ === "beleg" && b.quelle === undefined && b.argumentId === loesungsArgument(task),
    );
    if (ohne !== undefined) expect(check(task, { ...solution(task), beispiel: ohne.id })).toBe(false);
  }
});

const loesungsArgument = (task: ReturnType<typeof generate>) =>
  task.karten.find((b) => b.id === solution(task)["begruendung"])!.argumentId;

test("zerlegen: jeder Teil braucht seinen Typ, jeder Text kommt dran", () => {
  const p: Props = {
    modus: "zerlegen",
    streitfragen: dialektik,
    fremdtexte,
    typen: "these,begruendung,beispiel,beleg,gegenargument,entkraeftung,stoerer,information",
    texte,
  };
  rund(p);
  expect(new Set(seeds.map((s) => generate(s, p).frage)).size).toBe(fremdtexte.length);
});
