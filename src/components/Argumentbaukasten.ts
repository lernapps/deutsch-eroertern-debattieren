// K-10 Argumentationsbaukasten. Kopie aus lernapps/deutsch-miteinander-sprechen-und-ueberzeugen (Branch work,
// d0c5522), erweitert in lernapps/deutsch-argumentieren-und-diskutieren (lernapps/apps#1498).
// Zuerst gebaut in lernapps/deutsch-miteinander-sprechen-und-ueberzeugen nach
// docs/konzepte/K-10-argumentbaukasten.md (lernapps/app-templates, Branch konzepte/deutsch). Wer kopiert, nennt diese
// Herkunft. Er darf Typen, Felder, Modi und Streitfragen ergänzen; die Slots, die Störer, die Waage und die Form von
// Aufgabe und Antwort der Kernmodi bleiben.
//
// Modi: stecken (ein Argument bauen), waage (Argumente auf Pro und Contra legen), pruefen (den fehlerhaften Slot
// finden); Erweiterung sortieren (je Baustein den Typ wählen). Alle Texte für Kinder kommen aus den Props.
// Zuletzt kopiert aus lernapps/deutsch-argumentieren-und-diskutieren (main, 9bdca9d) nach
// lernapps/deutsch-eroertern-debattieren (lernapps/apps#1504). Dort erweitert: Modus dialektik (beide Seiten nach
// Sanduhr oder Reißverschluss), Modus zerlegen (Sätze eines fremden Texts ihren Typen zuordnen), Feld `quelle` am Beleg
// mit Pflicht (`quellePflicht`), Typen information, gegenargument, entkraeftung beim Zerlegen.
//
// Hier erweitert: sortieren unterscheidet den Beleg vom Beispiel, wenn `typen` ihn nennt; Störer-Art `zirkel`;
// Modi vergleichen (welches von zwei Argumenten wiegt schwerer, welche Frage entscheidet), ordnen (steigernd, nach
// `gewicht`) und entkraeften (Entkräftung zum Gegenargument und ein eigenes Argument).

import { bruch, ordnen as nachMuster, type Muster } from "./Muster.ts";
import { fuellen, mischen, zufall } from "./Zufall.ts";

export type Modus =
  | "stecken"
  | "waage"
  | "pruefen"
  | "sortieren"
  | "vergleichen"
  | "ordnen"
  | "entkraeften"
  | "dialektik"
  | "zerlegen";

export interface Fremdtext {
  /** @verbatim */
  id: string;
  titel: string;
  teile: {
    /** @verbatim */
    id: string;
    text: string;
    /** Der Typ des Teils. @verbatim */
    typ: string;
    /** Ein zweiter Typ, der auch gilt. @verbatim */
    auch?: string;
    /** Das Signalwort im Teil, für die Rückmeldung. */
    signal?: string;
  }[];
}

/** Ein Paar Argumente zum Vergleichen; `staerker` wiegt schwerer, `entscheidet` ist die Frage, die den Unterschied macht. */
export interface Paar {
  /** @verbatim */
  id: string;
  /** leicht: eines ist deutlich schwach; stark: beide sind stark. @verbatim */
  stufe: string;
  frage: string;
  a: string;
  b: string;
  /** a oder b @verbatim */
  staerker: string;
  /** betrifft, folge oder belegt @verbatim */
  entscheidet: string;
}

export const FRAGEN = ["betrifft", "folge", "belegt"] as const;
export const ENT_SLOTS = ["entkraeftung", "eigenes"] as const;
export type EntSlot = (typeof ENT_SLOTS)[number];

export interface Baustein {
  /** @verbatim */
  id: string;
  text: string;
  /** these, begruendung, beispiel, beleg, stoerer @verbatim */
  typ: string;
  /** pro oder contra @verbatim */
  seite: string;
  /** Verbindet Begründung und Beispiel oder Beleg. @verbatim */
  argumentId: string;
  /** Art eines Störers: drohung, schmeichelei, versprechen, alle-machen-das, behauptung-ohne-grund. @verbatim */
  art?: string;
  /** 1 bis 3; ohne Angabe 1. */
  gewicht?: number;
  /** Warum das Argument so schwer wiegt, für die Rückmeldung. */
  warum?: string;
  /** Quellenangabe eines Belegs. */
  quelle?: string;
}

export interface Streitfrage {
  /** @verbatim */
  id: string;
  frage: string;
  pro: string;
  contra: string;
  bausteine: Baustein[];
}

export interface Texte {
  aufgabeStecken: string;
  aufgabeSteckenPro: string;
  aufgabeSteckenContra: string;
  aufgabeWaage: string;
  aufgabePruefen: string;
  aufgabeSortieren: string;
  vorrat: string;
  argument: string;
  leer: string;
  gewaehlt: string;
  slotThese: string;
  frageThese: string;
  slotBegruendung: string;
  frageBegruendung: string;
  slotBeispiel: string;
  frageBeispiel: string;
  seiteFuer: string;
  seiteGegen: string;
  waagePro: string;
  waageContra: string;
  waageGleich: string;
  waageNeigt: string;
  typThese: string;
  typBegruendung: string;
  typBeispiel: string;
  typStoerer: string;
  typBeleg: string;
  aufgabeVergleichen: string;
  schwerer: string;
  welcheFrage: string;
  fragebetrifft: string;
  fragefolge: string;
  fragebelegt: string;
  falschStaerker: string;
  falschFrage: string;
  aufgabeOrdnen: string;
  hoch: string;
  runter: string;
  zuletzt: string;
  falschOrdnen: string;
  aufgabeEntkraeften: string;
  gegenargument: string;
  slotEntkraeftung: string;
  frageEntkraeftung: string;
  slotEigenes: string;
  frageEigenes: string;
  falschAnderesGegen: string;
  falschWiederholt: string;
  falschGegenseite: string;
  falschKeinEigenes: string;
  zirkel: string;
  /** Beim Prüfen: diesen Teil wählen. {slot} */
  waehlen: string;
  unbeantwortet: string;
  unbeantwortetOrdnen: string;
  falschTyp: string;
  falschStoerer: string;
  falschSeite: string;
  falschPaar: string;
  falschWaage: string;
  falschPruefenThese: string;
  falschPruefenBegruendung: string;
  falschPruefenBeispiel: string;
  falschSortieren: string;
  /** sortieren ohne Beispiele: Grund oder Druck. */
  falschSortierenDruck: string;
  aufgabeDialektik: string;
  aufgabeZerlegen: string;
  musterSanduhr: string;
  musterReissverschluss: string;
  dafuer: string;
  dagegen: string;
  falschMusterSeite: string;
  falschMusterGewicht: string;
  unbeantwortetZerlegen: string;
  waehleTyp: string;
  typInformation: string;
  typGegenargument: string;
  typEntkraeftung: string;
  falschZerlegen: string;
  signalHinweis: string;
  fragethese: string;
  fragebegruendung: string;
  fragebeispiel: string;
  fragebeleg: string;
  fragestoerer: string;
  frageinformation: string;
  fragegegenargument: string;
  frageentkraeftung: string;
  falschQuelle: string;
  quelle: string;
  drohung: string;
  schmeichelei: string;
  versprechen: string;
  alleMachenDas: string;
  behauptungOhneGrund: string;
}

export interface Props {
  modus: Modus;
  streitfragen: Streitfrage[];
  /** Feste Streitfrage, sonst nach dem seed. @verbatim */
  frage?: string | undefined;
  /** stecken: die Seite vorgeben („Du bist dafür.“). */
  seiteVorgeben?: boolean | undefined;
  /** stecken: ein Störer liegt im Vorrat. */
  mitStoerer?: boolean | undefined;
  /** sortieren: die Typen zur Wahl, durch Komma getrennt. @verbatim */
  typen?: string | undefined;
  texte: Texte[];
  /** vergleichen */
  paare?: Paar[] | undefined;
  /** vergleichen: nur Paare dieser Stufe. @verbatim */
  stufe?: string | undefined;
  /** ordnen: so viele Argumente; dialektik: so viele je Seite. */
  anzahl?: number | undefined;
  /** dialektik: sanduhr oder reissverschluss. @verbatim */
  muster?: "sanduhr" | "reissverschluss" | undefined;
  /** zerlegen: die Texte. */
  fremdtexte?: Fremdtext[] | undefined;
  /** stecken: Ein Beleg braucht eine Quelle. */
  quellePflicht?: boolean | undefined;
}

export type Slot = "these" | "begruendung" | "beispiel";
export const SLOTS: readonly Slot[] = ["these", "begruendung", "beispiel"];

export interface Task {
  modus: Modus;
  frage: string;
  /** stecken: die vorgegebene Seite; pruefen: die Seite des Arguments. */
  seite?: string;
  /** Die Bausteine der Aufgabe, in der Reihenfolge der Anzeige. */
  karten: Baustein[];
  /** pruefen: die Belegung der Slots. */
  belegt?: Record<Slot, Baustein>;
  /** pruefen: der fehlerhafte Slot. */
  fehler?: Slot;
  /** sortieren: die Typen zur Wahl. */
  typen?: string[];
  /** vergleichen: die Lösung. */
  staerker?: string;
  entscheidet?: string;
  /** entkraeften: das Gegenargument. */
  gegen?: Baustein;
  muster?: Muster;
  quellePflicht?: boolean;
}

/** vergleichen: {staerker: a|b, frage}. ordnen: {1: argumentId, 2: …}. entkraeften: {entkraeftung, eigenes}.
 * stecken: je Slot eine Baustein-ID. waage: je argumentId die Seite. pruefen: {slot}. sortieren: je Baustein der Typ. */
export type Answer = Record<string, string>;

const these = (f: Streitfrage, seite: string): Baustein => ({
  id: `these-${seite}`,
  text: seite === "pro" ? f.pro : f.contra,
  typ: "these",
  seite,
  argumentId: "keins",
});

/** Die Kategorie eines Typs: Ein Beleg steht im selben Slot wie ein Beispiel. */
export const kategorie = (typ: string) => (typ === "beleg" ? "beispiel" : typ);

/** Die Kategorie beim Sortieren: Nennt `typen` den Beleg, ist er eine eigene Art. */
export const sortenVon = (typen: readonly string[] | undefined, typ: string) =>
  typen?.includes("beleg") === true ? typ : kategorie(typ);

export function frageVon(props: Props, id: string): Streitfrage | undefined {
  return props.streitfragen.find((f) => f.id === id);
}

const waehle = <T>(liste: readonly T[], next: () => number): T => liste[Math.floor(next() * liste.length)] as T;

/** Ein zusammengehöriges Paar aus Begründung und Beispiel einer Seite. */
function paar(f: Streitfrage, seite: string, next: () => number): [Baustein, Baustein] {
  const begr = waehle(
    f.bausteine.filter((b) => b.typ === "begruendung" && b.seite === seite),
    next,
  );
  const bsp = f.bausteine.find((b) => kategorie(b.typ) === "beispiel" && b.argumentId === begr.argumentId);
  return [begr, bsp as Baustein];
}

const andere = (seite: string) => (seite === "pro" ? "contra" : "pro");

const PRUEF_FEHLER = [
  "these-typ",
  "begruendung-seite",
  "begruendung-stoerer",
  "begruendung-beispiel",
  "beispiel-fremd",
  "beispiel-stoerer",
];

function vergleichTask(seed: number, props: Props): Task {
  const paare = (props.paare ?? []).filter((p) => props.stufe === undefined || p.stufe === props.stufe);
  // ein seed läuft alle Paare in gemischter Reihenfolge durch, bevor sich eins wiederholt
  const n = paare.length;
  const reihe = mischen(paare, zufall(Math.floor((seed - 1) / n) + 3));
  const p = reihe[(seed - 1) % n] as Paar;
  const next = zufall(seed);
  const karte = (id: "a" | "b"): Baustein => ({ id, text: p[id], typ: "begruendung", seite: "pro", argumentId: id });
  const karten = next() < 0.5 ? [karte("a"), karte("b")] : [karte("b"), karte("a")];
  return { modus: "vergleichen", frage: p.id, karten, staerker: p.staerker, entscheidet: p.entscheidet };
}

/** Steigend: Das Gewicht fällt nirgends. */
export const steigt = (karten: readonly Baustein[]) =>
  karten.every((b, i) => i === 0 || (karten[i - 1]!.gewicht ?? 1) <= (b.gewicht ?? 1));

/** dialektik: je Seite Argumente mit verschiedenen Gewichten. */
function dialektikTask(props: Props, f: Streitfrage, next: () => number): Task {
  const n = props.anzahl ?? 2;
  const seite = next() < 0.5 ? "pro" : "contra";
  const jeSeite = (s: string) => {
    const pool = mischen(
      f.bausteine.filter((b) => b.typ === "begruendung" && b.seite === s),
      next,
    );
    const erste = [1, 2, 3].map((g) => pool.find((b) => b.gewicht === g)).filter((b) => b !== undefined);
    return mischen([...erste, ...pool.filter((b) => !erste.includes(b))], next).slice(0, n);
  };
  const muster = props.muster ?? "sanduhr";
  let karten = mischen([...jeSeite("pro"), ...jeSeite("contra")], next);
  if (bruch(karten, muster, seite) === undefined) karten = [...karten].reverse();
  return { modus: "dialektik", frage: f.id, seite, karten, muster };
}

/** zerlegen: ein seed läuft alle Texte durch; die Teile bleiben in der Reihenfolge des Texts. */
function zerlegenTask(seed: number, props: Props): Task {
  const texte = props.fremdtexte ?? [];
  const x = texte[(seed - 1) % texte.length] as Fremdtext;
  const karten = x.teile.map((p): Baustein => ({
    id: p.id,
    text: p.text,
    typ: p.typ,
    seite: "pro",
    argumentId: p.id,
    ...(p.auch === undefined ? {} : { art: p.auch }),
  }));
  const typen = (props.typen ?? "these,begruendung,beispiel,beleg,information").split(",").map((s) => s.trim());
  return { modus: "zerlegen", frage: x.id, karten, typen };
}

const teilVon = (props: Props, task: Task, id: string) =>
  props.fremdtexte?.find((x) => x.id === task.frage)?.teile.find((p) => p.id === id);

function ordnenTask(props: Props, f: Streitfrage, next: () => number): Task {
  const seite = f.bausteine[0]!.seite;
  const alle = mischen(
    f.bausteine.filter((b) => b.typ === "begruendung"),
    next,
  );
  const anzahl = props.anzahl ?? 3;
  // erst jedes Gewicht einmal, dann auffüllen: So hat jede Aufgabe eine Richtung
  const erste = [1, 2, 3].map((g) => alle.find((b) => b.gewicht === g)).filter((b) => b !== undefined);
  const karten = mischen([...erste, ...alle.filter((b) => !erste.includes(b))].slice(0, anzahl), next);
  if (steigt(karten)) karten.reverse();
  return { modus: "ordnen", frage: f.id, seite, karten };
}

function entkraeftenTask(f: Streitfrage, next: () => number): Task {
  const gegenueber = f.bausteine.filter((b) => b.typ === "entkraeftung");
  const richtig = waehle(gegenueber, next);
  const gegen = f.bausteine.find((b) => b.typ === "begruendung" && b.argumentId === richtig.argumentId)!;
  const eigen = richtig.seite;
  const andereEnt = waehle(
    gegenueber.filter((b) => b.seite === eigen && b.argumentId !== richtig.argumentId),
    next,
  );
  const eigene = f.bausteine.filter((b) => b.typ === "begruendung" && b.seite === eigen);
  const zweitesGegen = f.bausteine.find(
    (b) => b.typ === "begruendung" && b.seite === gegen.seite && b.id !== gegen.id,
  )!;
  const karten = mischen([richtig, andereEnt, ...eigene, zweitesGegen], next);
  return { modus: "entkraeften", frage: f.id, seite: eigen, karten, gegen };
}

export function generate(seed: number, props: Props): Task {
  if (props.modus === "vergleichen") return vergleichTask(seed, props);
  if (props.modus === "zerlegen") return zerlegenTask(seed, props);
  const next = zufall(seed);
  const f = (props.frage === undefined ? undefined : frageVon(props, props.frage)) ?? waehle(props.streitfragen, next);
  const stoerer = f.bausteine.filter((b) => b.typ === "stoerer");
  const seite = next() < 0.5 ? "pro" : "contra";

  if (props.modus === "ordnen") return ordnenTask(props, f, next);
  if (props.modus === "entkraeften") return entkraeftenTask(f, next);
  if (props.modus === "dialektik") return dialektikTask(props, f, next);

  if (props.modus === "waage") {
    const begr = mischen(
      f.bausteine.filter((b) => b.typ === "begruendung"),
      next,
    );
    const pro = begr.filter((b) => b.seite === "pro");
    const contra = begr.filter((b) => b.seite === "contra");
    // beide Seiten können überwiegen
    const [p, c] = waehle(
      [
        [2, 1],
        [1, 2],
        [2, 2],
      ] as const,
      next,
    );
    const karten = mischen([...pro.slice(0, p), ...contra.slice(0, c)], next);
    return { modus: "waage", frage: f.id, karten };
  }

  const [begr, bsp] = paar(f, seite, next);
  const [gBegr, gBsp] = paar(f, andere(seite), next);
  // das zweite Argument derselben Seite: Sein Beispiel passt zur These, aber nicht zur Begründung
  const zweite = f.bausteine.find((b) => b.typ === "begruendung" && b.seite === seite && b.id !== begr.id)!;
  const zBsp = f.bausteine.find((b) => kategorie(b.typ) === "beispiel" && b.argumentId === zweite.argumentId)!;

  if (props.modus === "pruefen") {
    // Störer kommen nur vor, wo die Seite sie erklärt hat
    const art = waehle(
      PRUEF_FEHLER.filter((a) => props.mitStoerer === true || !a.endsWith("stoerer")),
      next,
    );
    const belegt: Record<Slot, Baustein> = { these: these(f, seite), begruendung: begr, beispiel: bsp };
    let fehler: Slot = "begruendung";
    if (art === "these-typ") {
      fehler = "these";
      belegt.these = gBsp;
    } else if (art === "begruendung-seite") {
      belegt.begruendung = gBegr;
    } else if (art === "begruendung-stoerer") {
      belegt.begruendung = waehle(stoerer, next);
    } else if (art === "begruendung-beispiel") {
      belegt.begruendung = gBsp;
    } else if (art === "beispiel-fremd") {
      fehler = "beispiel";
      // meist gleiches Thema, falsche Stelle: der Fall gehört zur anderen Begründung derselben Seite
      belegt.beispiel = waehle([zBsp, zBsp, gBsp], next);
    } else {
      fehler = "beispiel";
      belegt.beispiel = waehle(stoerer, next);
    }
    return { modus: "pruefen", frage: f.id, seite, karten: SLOTS.map((s) => belegt[s]), belegt, fehler };
  }

  if (props.modus === "sortieren") {
    const typen = (props.typen ?? "these,begruendung,beispiel").split(",").map((s) => s.trim());
    const vorrat: Baustein[] = [];
    for (const typ of typen) {
      const passend = mischen(
        [these(f, "pro"), these(f, "contra"), ...f.bausteine].filter((b) => sortenVon(typen, b.typ) === typ),
        next,
      );
      vorrat.push(...passend.slice(0, 2));
    }
    return { modus: "sortieren", frage: f.id, karten: mischen(vorrat, next), typen };
  }

  // beide Argumente derselben Seite: Das Beispiel muss zu genau der gewählten Begründung passen
  const karten = [these(f, "pro"), these(f, "contra"), begr, bsp, zweite, zBsp, gBegr, gBsp];
  if (props.mitStoerer === true) karten.push(waehle(stoerer, next));
  const task: Task = { modus: "stecken", frage: f.id, karten: mischen(karten, next) };
  if (props.seiteVorgeben === true) task.seite = seite;
  if (props.quellePflicht === true) {
    task.quellePflicht = true;
    // zum Beleg auch die Fassung ohne Quelle
    const ohne = f.bausteine.filter(
      (b) => b.typ === "beleg" && b.quelle === undefined && task.karten.some((k) => k.argumentId === b.argumentId),
    );
    task.karten = mischen([...task.karten, ...ohne], next);
  }
  return task;
}

const karte = (task: Task, id: string | undefined) => task.karten.find((b) => b.id === id);

/** Die argumentIds einer Waage-Aufgabe. */
export const argumente = (task: Task) => task.karten.map((b) => b.argumentId);

/** Der erste Slot, der nicht passt, mit dem Grund; `undefined`, wenn alles passt. */
function steckFehler(
  task: Task,
  answer: Answer,
): { slot: Slot; grund: "typ" | "stoerer" | "seite" | "paar" | "quelle"; b: Baustein } | undefined {
  const t = karte(task, answer["these"]);
  const b = karte(task, answer["begruendung"]);
  const e = karte(task, answer["beispiel"]);
  const falsch = (slot: Slot, x: Baustein, grund: "typ" | "seite" | "paar") => ({
    slot,
    b: x,
    grund: x.typ === "stoerer" ? ("stoerer" as const) : grund,
  });
  if (t === undefined || b === undefined || e === undefined) return undefined;
  // ein Zirkelsatz ist die Meinung in anderen Worten, also eine brauchbare These
  if (t.typ !== "these" && !(t.typ === "stoerer" && t.art === "zirkel")) return falsch("these", t, "typ");
  if (task.seite !== undefined && t.seite !== task.seite) return falsch("these", t, "seite");
  if (b.typ !== "begruendung") return falsch("begruendung", b, "typ");
  if (b.seite !== t.seite) return falsch("begruendung", b, "seite");
  if (kategorie(e.typ) !== "beispiel") return falsch("beispiel", e, "typ");
  if (e.argumentId !== b.argumentId) return falsch("beispiel", e, "paar");
  if (task.quellePflicht === true && e.typ === "beleg" && e.quelle === undefined) {
    return { slot: "beispiel", grund: "quelle", b: e };
  }
  return undefined;
}

const vollstaendig = (task: Task, answer: Answer): boolean => {
  if (task.modus === "dialektik") return task.karten.every((_, i) => karte(task, answer[String(i + 1)]) !== undefined);
  if (task.modus === "vergleichen") return answer["staerker"] !== undefined && answer["frage"] !== undefined;
  if (task.modus === "ordnen") return task.karten.every((_, i) => karte(task, answer[String(i + 1)]) !== undefined);
  if (task.modus === "entkraeften") return ENT_SLOTS.every((s) => karte(task, answer[s]) !== undefined);
  if (task.modus === "stecken") return SLOTS.every((s) => karte(task, answer[s]) !== undefined);
  if (task.modus === "waage") return task.karten.every((b) => answer[b.argumentId] !== undefined);
  if (task.modus === "pruefen") return answer["slot"] !== undefined;
  return task.karten.every((b) => answer[b.id] !== undefined);
};

export function check(task: Task, answer: Answer | undefined): boolean {
  if (answer === undefined || answer === null || !vollstaendig(task, answer)) return false;
  if (task.modus === "vergleichen") return answer["staerker"] === task.staerker && answer["frage"] === task.entscheidet;
  if (task.modus === "ordnen") {
    const reihe = reihung(task, answer);
    return new Set(reihe).size === task.karten.length && steigt(reihe);
  }
  if (task.modus === "entkraeften") return entFehler(task, answer) === undefined;
  if (task.modus === "dialektik") {
    const r = reihung(task, answer);
    return new Set(r).size === task.karten.length && bruch(r, task.muster!, task.seite!) === undefined;
  }
  if (task.modus === "zerlegen") return task.karten.every((b) => answer[b.id] === b.typ || answer[b.id] === b.art);
  if (task.modus === "stecken") return steckFehler(task, answer) === undefined;
  if (task.modus === "waage") return task.karten.every((b) => answer[b.argumentId] === b.seite);
  if (task.modus === "pruefen") return answer["slot"] === task.fehler;
  return task.karten.every((b) => answer[b.id] === sortenVon(task.typen, b.typ));
}

/** ordnen: die Karten in der Reihenfolge der Antwort. */
export const reihung = (task: Task, answer: Answer) =>
  task.karten.map((_, i) => karte(task, answer[String(i + 1)]) as Baustein);

const alsReihe = (karten: readonly Baustein[]): Answer =>
  Object.fromEntries(karten.map((b, i) => [String(i + 1), b.id]));

/** entkraeften: der erste Slot, der nicht passt, mit dem Schlüssel der Meldung. */
function entFehler(task: Task, answer: Answer) {
  const ent = karte(task, answer["entkraeftung"]);
  const eigen = karte(task, answer["eigenes"]);
  if (ent === undefined || eigen === undefined) return undefined;
  const meldung = (
    b: Baustein,
    grund: "falschAnderesGegen" | "falschWiederholt" | "falschGegenseite" | "falschKeinEigenes",
  ) => ({
    b,
    grund,
  });
  if (ent.typ === "entkraeftung") {
    if (ent.argumentId !== task.gegen!.argumentId) return meldung(ent, "falschAnderesGegen");
  } else return meldung(ent, ent.seite === task.seite ? "falschWiederholt" : "falschGegenseite");
  if (eigen.typ === "entkraeftung") return meldung(eigen, "falschKeinEigenes");
  if (eigen.seite !== task.seite) return meldung(eigen, "falschGegenseite");
  return undefined;
}

export function solution(task: Task): Answer {
  if (task.modus === "dialektik") return alsReihe(nachMuster(task.karten, task.muster!, task.seite!));
  if (task.modus === "zerlegen") return Object.fromEntries(task.karten.map((b) => [b.id, b.typ]));
  if (task.modus === "vergleichen") return { staerker: task.staerker!, frage: task.entscheidet! };
  if (task.modus === "ordnen") return alsReihe([...task.karten].sort((x, y) => (x.gewicht ?? 1) - (y.gewicht ?? 1)));
  if (task.modus === "entkraeften") {
    const ent = task.karten.find((b) => b.typ === "entkraeftung" && b.argumentId === task.gegen!.argumentId)!;
    const eigen = task.karten.find((b) => b.typ === "begruendung" && b.seite === task.seite)!;
    return { entkraeftung: ent.id, eigenes: eigen.id };
  }
  if (task.modus === "waage") return Object.fromEntries(task.karten.map((b) => [b.argumentId, b.seite]));
  if (task.modus === "pruefen") return { slot: task.fehler ?? "begruendung" };
  if (task.modus === "sortieren")
    return Object.fromEntries(task.karten.map((b) => [b.id, sortenVon(task.typen, b.typ)]));
  const seite = task.seite ?? "pro";
  const begr = task.karten.find((b) => b.typ === "begruendung" && b.seite === seite);
  const bsp = task.karten.find(
    (b) =>
      kategorie(b.typ) === "beispiel" &&
      b.argumentId === begr?.argumentId &&
      !(task.quellePflicht === true && b.typ === "beleg" && b.quelle === undefined),
  );
  return { these: `these-${seite}`, begruendung: begr?.id ?? "", beispiel: bsp?.id ?? "" };
}

export function wrong(task: Task): Answer {
  const antwort = solution(task);
  if (task.modus === "vergleichen") {
    antwort["staerker"] = task.staerker === "a" ? "b" : "a";
  } else if (task.modus === "ordnen") {
    return alsReihe([...task.karten].sort((x, y) => (y.gewicht ?? 1) - (x.gewicht ?? 1)));
  } else if (task.modus === "entkraeften") {
    [antwort["entkraeftung"], antwort["eigenes"]] = [antwort["eigenes"] ?? "", antwort["entkraeftung"] ?? ""];
  } else if (task.modus === "dialektik") {
    return alsReihe([...nachMuster(task.karten, task.muster!, task.seite!)].reverse());
  } else if (task.modus === "zerlegen") {
    const b = task.karten[0] as Baustein;
    antwort[b.id] = (task.typen ?? []).find((typ) => typ !== b.typ && typ !== b.art) ?? "";
  } else if (task.modus === "waage") {
    const b = task.karten[0] as Baustein;
    antwort[b.argumentId] = andere(b.seite);
  } else if (task.modus === "pruefen") {
    antwort["slot"] = SLOTS.find((s) => s !== task.fehler) ?? "these";
  } else if (task.modus === "sortieren") {
    const b = task.karten[0] as Baustein;
    antwort[b.id] = (task.typen ?? []).find((t) => t !== sortenVon(task.typen, b.typ)) ?? "";
  } else {
    [antwort["begruendung"], antwort["beispiel"]] = [antwort["beispiel"] ?? "", antwort["begruendung"] ?? ""];
  }
  return antwort;
}

export const slotName = (t: Texte, s: Slot) =>
  s === "these" ? t.slotThese : s === "begruendung" ? t.slotBegruendung : t.slotBeispiel;
export const slotFrage = (t: Texte, s: Slot) =>
  s === "these" ? t.frageThese : s === "begruendung" ? t.frageBegruendung : t.frageBeispiel;
export const typName = (t: Texte, typ: string) =>
  typ === "these"
    ? t.typThese
    : typ === "begruendung"
      ? t.typBegruendung
      : typ === "beispiel"
        ? t.typBeispiel
        : typ === "beleg"
          ? t.typBeleg
          : typ === "information"
            ? t.typInformation
            : typ === "gegenargument"
              ? t.typGegenargument
              : typ === "entkraeftung"
                ? t.typEntkraeftung
                : t.typStoerer;

const artText = (t: Texte, art: string | undefined) =>
  art === "drohung"
    ? t.drohung
    : art === "schmeichelei"
      ? t.schmeichelei
      : art === "versprechen"
        ? t.versprechen
        : art === "alle-machen-das"
          ? t.alleMachenDas
          : art === "zirkel"
            ? t.zirkel
            : t.behauptungOhneGrund;

const textVon = (props: Props): Texte => props.texte[0] as Texte;

export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (answer === undefined || answer === null || !vollstaendig(task, answer)) return undefined;
  const t = textVon(props);
  if (task.modus === "dialektik") {
    const r = reihung(task, answer);
    const x = bruch(r, task.muster!, task.seite!);
    if (x === undefined) return undefined;
    const muster = task.muster === "sanduhr" ? t.musterSanduhr : t.musterReissverschluss;
    const werte = { muster, stelle: String(x.stelle + 1), text: r[x.stelle]!.text.replace(/\.$/, "") };
    return fuellen(x.grund === "seite" ? t.falschMusterSeite : t.falschMusterGewicht, werte);
  }
  if (task.modus === "zerlegen") {
    const falsch = task.karten.filter((b) => answer[b.id] !== b.typ && answer[b.id] !== b.art);
    const b = falsch[0];
    if (b === undefined) return undefined;
    const gewaehltTyp = answer[b.id]!;
    const signal = teilVon(props, task, b.id)?.signal;
    const meldung = fuellen(t.falschZerlegen, {
      anzahl: String(falsch.length),
      nr: String(task.karten.indexOf(b) + 1),
      typ: typName(t, gewaehltTyp),
      frage: t[`frage${gewaehltTyp}` as keyof Texte],
    });
    return signal === undefined ? meldung : `${meldung} ${fuellen(t.signalHinweis, { signal })}`;
  }
  if (task.modus === "vergleichen") {
    if (answer["staerker"] !== task.staerker) return t.falschStaerker;
    return answer["frage"] !== task.entscheidet ? t.falschFrage : undefined;
  }
  if (task.modus === "ordnen") {
    const reihe = reihung(task, answer);
    const i = reihe.findIndex((b, k) => k > 0 && (reihe[k - 1]!.gewicht ?? 1) > (b.gewicht ?? 1));
    if (i < 0) return undefined;
    const schwer = reihe[i - 1]!;
    const leicht = reihe[i]!;
    return fuellen(t.falschOrdnen, {
      schwer: schwer.text,
      gs: String(schwer.gewicht ?? 1),
      leicht: leicht.text,
      gl: String(leicht.gewicht ?? 1),
      warum: schwer.warum ?? "",
    });
  }
  if (task.modus === "entkraeften") {
    const fehler = entFehler(task, answer);
    return fehler === undefined ? undefined : fuellen(t[fehler.grund], { text: fehler.b.text });
  }
  if (task.modus === "waage") {
    const b = task.karten.find((x) => answer[x.argumentId] !== x.seite);
    return b === undefined ? undefined : fuellen(t.falschWaage, { text: b.text });
  }
  if (task.modus === "pruefen") {
    const slot = answer["slot"] as Slot;
    if (slot === task.fehler) return undefined;
    return slot === "these"
      ? t.falschPruefenThese
      : slot === "begruendung"
        ? t.falschPruefenBegruendung
        : t.falschPruefenBeispiel;
  }
  if (task.modus === "sortieren") {
    const b = task.karten.find((x) => answer[x.id] !== sortenVon(task.typen, x.typ));
    if (b === undefined) return undefined;
    // Grund oder Druck: Die Meldung nennt die Art nicht, sie verriete die Lösung
    if (task.typen?.includes("stoerer") === true && !task.typen.includes("beispiel")) {
      return fuellen(t.falschSortierenDruck, { text: b.text });
    }
    const anzahl = task.karten.filter((x) => answer[x.id] !== sortenVon(task.typen, x.typ)).length;
    const meldung = fuellen(t.falschSortieren, { text: b.text, anzahl: String(anzahl) });
    return b.typ === "stoerer" ? `${meldung} ${fuellen(t.falschStoerer, { art: artText(t, b.art) })}` : meldung;
  }
  const fehler = steckFehler(task, answer);
  if (fehler === undefined) return undefined;
  const werte = {
    slot: slotName(t, fehler.slot),
    frage: slotFrage(t, fehler.slot),
    text: fehler.b.text,
    typ: typName(t, fehler.b.typ),
  };
  if (fehler.grund === "stoerer") return fuellen(t.falschStoerer, { ...werte, art: artText(t, fehler.b.art) });
  if (fehler.grund === "quelle") return fuellen(t.falschQuelle, werte);
  return fuellen(fehler.grund === "typ" ? t.falschTyp : fehler.grund === "seite" ? t.falschSeite : t.falschPaar, werte);
}

export function unanswered(props: Props, _lang?: string): string {
  const t = textVon(props);
  if (props.modus === "zerlegen") return t.unbeantwortetZerlegen;
  return props.modus === "ordnen" || props.modus === "dialektik" ? t.unbeantwortetOrdnen : t.unbeantwortet;
}

export function aufgabenText(task: Task, props: Props): string {
  const t = textVon(props);
  if (task.modus === "dialektik") {
    return fuellen(t.aufgabeDialektik, {
      frage: frageVon(props, task.frage)?.frage ?? "",
      seite: task.seite === "pro" ? t.dafuer : t.dagegen,
      muster: task.muster === "sanduhr" ? t.musterSanduhr : t.musterReissverschluss,
    });
  }
  if (task.modus === "zerlegen") {
    return fuellen(t.aufgabeZerlegen, { titel: props.fremdtexte?.find((x) => x.id === task.frage)?.titel ?? "" });
  }
  const frage =
    task.modus === "vergleichen"
      ? (props.paare?.find((p) => p.id === task.frage)?.frage ?? "")
      : (frageVon(props, task.frage)?.frage ?? "");
  const these = frageVon(props, task.frage);
  const vorlage =
    task.modus === "vergleichen"
      ? t.aufgabeVergleichen
      : task.modus === "ordnen"
        ? t.aufgabeOrdnen
        : task.modus === "entkraeften"
          ? t.aufgabeEntkraeften
          : task.modus === "waage"
            ? t.aufgabeWaage
            : task.modus === "pruefen"
              ? task.seite === "pro"
                ? `${t.seiteFuer} ${t.aufgabePruefen}`
                : `${t.seiteGegen} ${t.aufgabePruefen}`
              : task.modus === "sortieren"
                ? t.aufgabeSortieren
                : task.seite === "pro"
                  ? t.aufgabeSteckenPro
                  : task.seite === "contra"
                    ? t.aufgabeSteckenContra
                    : t.aufgabeStecken;
  const these_ = (task.seite === "contra" ? these?.contra : these?.pro) ?? "";
  return fuellen(vorlage, { frage, these: these_, gegen: task.gegen?.text ?? "" });
}

export function describe(task: Task, props: Props, _lang?: string): { task: string; solution: string } {
  const t = textVon(props);
  const loesung = solution(task);
  const zeilen = task.karten.map((b) => `- „${b.text}“`);
  let sol: string[];
  if (task.modus === "vergleichen") {
    sol = [`„${karte(task, task.staerker)?.text}“: ${t[`frage${task.entscheidet as (typeof FRAGEN)[number]}`]}`];
  } else if (task.modus === "ordnen" || task.modus === "dialektik") {
    sol = reihung(task, loesung).map((b) => `- „${b.text}“`);
  } else if (task.modus === "zerlegen") {
    sol = task.karten.map((b) => `- „${b.text}“ → ${typName(t, b.typ)}`);
  } else if (task.modus === "entkraeften") {
    sol = [
      `- ${t.slotEntkraeftung}: „${karte(task, loesung["entkraeftung"])?.text}“`,
      `- ${t.slotEigenes}: „${karte(task, loesung["eigenes"])?.text}“`,
    ];
  } else if (task.modus === "waage") {
    sol = task.karten.map((b) => `- „${b.text}“ → ${b.seite === "pro" ? t.waagePro : t.waageContra}`);
  } else if (task.modus === "sortieren") {
    sol = task.karten.map((b) => `- „${b.text}“ → ${typName(t, sortenVon(task.typen, b.typ))}`);
  } else if (task.modus === "pruefen") {
    sol = [slotName(t, task.fehler ?? "begruendung")];
  } else {
    sol = SLOTS.map((s) => `- ${slotName(t, s)}: „${karte(task, loesung[s])?.text ?? ""}“`);
  }
  const aufgabe =
    task.modus === "pruefen" ? SLOTS.map((s) => `- ${slotName(t, s)}: „${task.belegt?.[s].text ?? ""}“`) : zeilen;
  return { task: [aufgabenText(task, props), "", ...aufgabe].join("\n"), solution: sol.join("\n") };
}

export const about = {
  task: "Argumentationsbaukasten: Zu einer Streitfrage baut das Kind ein Argument aus These, Begründung und Beispiel, legt Gründe auf die Waage Pro oder Contra, sucht den Teil eines Arguments, der nicht passt, oder sortiert Sätze nach ihrem Typ. Dann drückt es „Prüfen“.",
  answer: "Je nach Aufgabe: ein Satz je Slot, eine Seite je Grund, ein Slot oder ein Typ je Satz.",
  correct:
    "Die Begründung beantwortet „Warum?“ für die Seite der These, das Beispiel zeigt genau diese Begründung. Überredung passt in keinen Slot.",
  mistakes: [
    "Ein Beispiel als Begründung genommen oder umgekehrt.",
    "Eine Begründung der Gegenseite zur These gelegt.",
    "Einen Störer (Drohung, Versprechen, „alle machen das“) als Grund gezählt.",
  ],
};
