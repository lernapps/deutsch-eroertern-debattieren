<script setup lang="ts">
// K-10 Argumentationsbaukasten. Kopie aus lernapps/deutsch-miteinander-sprechen-und-ueberzeugen (work, d0c5522),
// hier um Beleg, Zirkel, vergleichen, ordnen und entkraeften erweitert; zuerst gebaut in jener App (siehe
// Argumentbaukasten.ts); für lernapps/apps#1504 um dialektik, zerlegen und die Quelle am Beleg erweitert. Stecken: Baustein antippen, dann den Slot. Waage, Prüfen und Sortieren: Knöpfe je Zeile.
import { computed, nextTick, ref, watch } from "vue";
import {
  aufgabenText,
  ENT_SLOTS,
  FRAGEN,
  generate,
  slotFrage,
  slotName,
  SLOTS,
  typName,
  type Answer,
  type EntSlot,
  type Slot,
} from "./Argumentbaukasten.ts";
import { fuellen } from "./Zufall.ts";

const props = defineProps<{
  /** @verbatim */
  modus:
    | "stecken"
    | "waage"
    | "pruefen"
    | "sortieren"
    | "vergleichen"
    | "ordnen"
    | "entkraeften"
    | "dialektik"
    | "zerlegen";
  /** @verbatim */
  muster?: "sanduhr" | "reissverschluss";
  /** zerlegen: Texte (Daten). */
  fremdtexte?: {
    /** @verbatim */
    id: string;
    titel: string;
    teile: {
      /** @verbatim */
      id: string;
      text: string;
      /** @verbatim */
      typ: string;
      /** @verbatim */
      auch?: string;
      signal?: string;
    }[];
  }[];
  quellePflicht?: boolean;
  gewichtZeigen?: boolean;
  /** vergleichen: Paare (Daten). */
  paare?: {
    /** @verbatim */
    id: string;
    /** @verbatim */
    stufe: string;
    frage: string;
    a: string;
    b: string;
    /** @verbatim */
    staerker: string;
    /** @verbatim */
    entscheidet: string;
  }[];
  /** @verbatim */
  stufe?: string;
  anzahl?: number;
  /** Streitfragen mit Bausteinen (Daten). */
  streitfragen: {
    /** @verbatim */
    id: string;
    frage: string;
    pro: string;
    contra: string;
    bausteine: {
      /** @verbatim */
      id: string;
      text: string;
      /** @verbatim */
      typ: string;
      /** @verbatim */
      seite: string;
      /** @verbatim */
      argumentId: string;
      /** @verbatim */
      art?: string;
      gewicht?: number;
      warum?: string;
      quelle?: string;
    }[];
  }[];
  /** @verbatim */
  frage?: string;
  seiteVorgeben?: boolean;
  mitStoerer?: boolean;
  /** @verbatim */
  typen?: string;
  texte: {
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
  }[];
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const t = computed(() => props.texte[0]!);
const task = computed(() => generate(props.seed, props));
const titel = computed(() => aufgabenText(task.value, props));

const wahl = ref<Answer>({});
const gewaehlt = ref<string | undefined>(undefined);
/** ordnen: die Reihenfolge der Karten, wie das Kind sie gerade hat. */
const reihe = ref<string[]>([]);
watch(
  () => props.seed,
  () => {
    wahl.value = {};
    gewaehlt.value = undefined;
    reihe.value = [];
  },
);

const geordnet = computed(() => {
  const ids = reihe.value.length > 0 ? reihe.value : task.value.karten.map((b) => b.id);
  return ids.map((id) => task.value.karten.find((b) => b.id === id)!);
});

const wurzel = ref<HTMLElement | null>(null);

function schieben(i: number, um: number): void {
  const ids = geordnet.value.map((b) => b.id);
  [ids[i], ids[i + um]] = [ids[i + um]!, ids[i]!];
  reihe.value = ids;
  emit("answer", Object.fromEntries(ids.map((id, k) => [String(k + 1), id])));
  // der Fokus bleibt bei der verschobenen Karte, auch wenn sie am Rand ankommt
  void nextTick(() => {
    const knoepfe = wurzel.value?.querySelectorAll<HTMLButtonElement>(`[data-karte="${ids[i + um]}"]`);
    const passend = [...(knoepfe ?? [])].find((k) => !k.disabled && k.dataset["um"] === String(um));
    (passend ?? [...(knoepfe ?? [])].find((k) => !k.disabled))?.focus();
  });
}

function typSetzen(id: string, typ: string): void {
  const neu = { ...wahl.value };
  if (typ === "") delete neu[id];
  else neu[id] = typ;
  setzen(neu);
}

function setzen(neu: Answer): void {
  wahl.value = neu;
  const x = task.value;
  const n =
    x.modus === "stecken"
      ? SLOTS.length
      : x.modus === "pruefen"
        ? 1
        : x.modus === "vergleichen" || x.modus === "entkraeften"
          ? 2
          : x.karten.length;
  emit("answer", Object.keys(neu).length === n ? { ...neu } : undefined);
}

const slots = computed(() =>
  task.value.modus === "entkraeften"
    ? ENT_SLOTS.map((s) => ({
        id: s as Slot | EntSlot,
        name: s === "entkraeftung" ? t.value.slotEntkraeftung : t.value.slotEigenes,
        frage: s === "entkraeftung" ? t.value.frageEntkraeftung : t.value.frageEigenes,
      }))
    : SLOTS.map((s) => ({ id: s as Slot | EntSlot, name: slotName(t.value, s), frage: slotFrage(t.value, s) })),
);
const textVon = (id: string | undefined) => task.value.karten.find((b) => b.id === id)?.text;
const frei = computed(() => task.value.karten.filter((b) => !Object.values(wahl.value).includes(b.id)));

function slotTippen(slot: Slot | EntSlot): void {
  const neu = { ...wahl.value };
  if (gewaehlt.value !== undefined) {
    neu[slot] = gewaehlt.value;
    gewaehlt.value = undefined;
  } else delete neu[slot];
  setzen(neu);
}

/** Ablegen über die Knöpfe unter der Karte: Der Fokus geht zum nächsten Baustein, sonst fiele er auf die Seite. */
function ablegenDirekt(slot: Slot | EntSlot): void {
  slotTippen(slot);
  void nextTick(() => wurzel.value?.querySelector<HTMLElement>("button.karte")?.focus());
}

const schale = (seite: string) => task.value.karten.filter((b) => wahl.value[b.argumentId] === seite);
const summe = (seite: string) => schale(seite).reduce((s, b) => s + (b.gewicht ?? 1), 0);
const neigung = computed(() => {
  const pro = summe("pro");
  const contra = summe("contra");
  const vorlage = pro === contra ? t.value.waageGleich : t.value.waageNeigt;
  return fuellen(vorlage, {
    pro: `${t.value.waagePro} ${pro}`,
    contra: `${t.value.waageContra} ${contra}`,
    seite: pro > contra ? t.value.waagePro : t.value.waageContra,
  });
});
const winkel = computed(() => Math.max(-9, Math.min(9, (summe("contra") - summe("pro")) * 4)));
</script>

<template>
  <div ref="wurzel" class="baukasten" @keydown.escape="gewaehlt = undefined">
    <p>{{ titel }}</p>

    <p v-if="task.modus === 'entkraeften'" class="gegen">
      <strong>{{ t.gegenargument }}</strong> {{ task.gegen?.text }}
    </p>

    <div v-if="task.modus === 'stecken' || task.modus === 'entkraeften'" class="bau">
      <div role="group" :aria-label="t.argument">
        <p class="kopf">{{ t.argument }}</p>
        <ul>
          <li v-for="s in slots" :key="s.id">
            <button type="button" class="slot" :class="{ belegt: wahl[s.id] !== undefined }" @click="slotTippen(s.id)">
              <strong>{{ s.name }}</strong>
              <span class="leise">{{ s.frage }}</span>
              <span>{{ textVon(wahl[s.id]) ?? t.leer }}</span>
            </button>
          </li>
        </ul>
      </div>
      <div role="group" :aria-label="t.vorrat">
        <p class="kopf">{{ t.vorrat }}</p>
        <ul>
          <li v-for="b in frei" :key="b.id">
            <button
              type="button"
              class="karte"
              :aria-pressed="gewaehlt === b.id"
              @click="gewaehlt = gewaehlt === b.id ? undefined : b.id"
            >
              <span v-if="gewaehlt === b.id" aria-hidden="true">➜ </span>{{ b.text }}
              <small v-if="b.quelle" class="quelle">{{ t.quelle }} {{ b.quelle }}</small>
            </button>
            <!-- die Plätze gleich unter der Karte: am Handy muss man nicht hochscrollen -->
            <span v-if="gewaehlt === b.id" class="knoepfe direkt">
              <button v-for="s in slots" :key="s.id" type="button" class="wahl" @click="ablegenDirekt(s.id)">
                {{ s.name }}
              </button>
            </span>
          </li>
        </ul>
      </div>
    </div>

    <div v-else-if="task.modus === 'vergleichen'">
      <ul>
        <li v-for="b in task.karten" :key="b.id" class="zeile">
          <span>{{ b.text }}</span>
          <button
            type="button"
            class="wahl"
            :aria-pressed="wahl['staerker'] === b.id"
            :aria-label="`${t.schwerer}: ${b.text}`"
            @click="setzen({ ...wahl, staerker: b.id })"
          >
            <span v-if="wahl['staerker'] === b.id" aria-hidden="true">➜ </span>{{ t.schwerer }}
          </button>
        </li>
      </ul>
      <div role="group" :aria-label="t.welcheFrage">
        <p class="kopf">{{ t.welcheFrage }}</p>
        <span class="knoepfe">
          <button
            v-for="f in FRAGEN"
            :key="f"
            type="button"
            class="wahl"
            :aria-pressed="wahl['frage'] === f"
            @click="setzen({ ...wahl, frage: f })"
          >
            <span v-if="wahl['frage'] === f" aria-hidden="true">➜ </span>{{ t[`frage${f}`] }}
          </button>
        </span>
      </div>
    </div>

    <div v-else-if="task.modus === 'ordnen' || task.modus === 'dialektik'">
      <ol class="reihe">
        <li v-for="(b, i) in geordnet" :key="b.id" class="zeile">
          <span
            >{{ i + 1 }}.
            <strong v-if="task.modus === 'dialektik'">{{ b.seite === "pro" ? t.dafuer : t.dagegen }}: </strong
            >{{ b.text }}</span
          >
          <span class="knoepfe">
            <button
              type="button"
              class="wahl"
              :data-karte="b.id"
              data-um="-1"
              :disabled="i === 0"
              :aria-label="`${t.hoch}: ${b.text}`"
              @click="schieben(i, -1)"
              @keydown.up.prevent="i > 0 && schieben(i, -1)"
              @keydown.down.prevent="i < geordnet.length - 1 && schieben(i, 1)"
            >
              ↑ {{ t.hoch }}
            </button>
            <button
              type="button"
              class="wahl"
              :data-karte="b.id"
              data-um="1"
              :disabled="i === geordnet.length - 1"
              :aria-label="`${t.runter}: ${b.text}`"
              @click="schieben(i, 1)"
              @keydown.up.prevent="i > 0 && schieben(i, -1)"
              @keydown.down.prevent="i < geordnet.length - 1 && schieben(i, 1)"
            >
              ↓ {{ t.runter }}
            </button>
          </span>
        </li>
      </ol>
      <p v-if="task.modus === 'ordnen'" class="leise">{{ t.zuletzt }}</p>
    </div>

    <ol v-else-if="task.modus === 'zerlegen'" class="reihe">
      <li v-for="(b, i) in task.karten" :key="b.id" class="zeile">
        <span>{{ i + 1 }}. {{ b.text }}</span>
        <select
          class="wahl"
          :value="wahl[b.id] ?? ''"
          :aria-label="`${t.waehleTyp} ${i + 1}`"
          @change="typSetzen(b.id, ($event.target as HTMLSelectElement).value)"
        >
          <option value="">{{ t.waehleTyp }}</option>
          <option v-for="typ in task.typen" :key="typ" :value="typ">{{ typName(t, typ) }}</option>
        </select>
      </li>
    </ol>

    <ul v-else-if="task.modus === 'waage'">
      <li v-for="b in task.karten" :key="b.argumentId" class="zeile">
        <span>{{ b.text }}</span>
        <span class="knoepfe" role="group" :aria-label="b.text">
          <button
            v-for="seite in ['pro', 'contra']"
            :key="seite"
            type="button"
            class="wahl"
            :aria-pressed="wahl[b.argumentId] === seite"
            @click="setzen({ ...wahl, [b.argumentId]: seite })"
          >
            <span v-if="wahl[b.argumentId] === seite" aria-hidden="true">➜ </span
            >{{ seite === "pro" ? t.waagePro : t.waageContra }}
          </button>
        </span>
      </li>
    </ul>

    <ul v-else-if="task.modus === 'pruefen'">
      <li v-for="s in SLOTS" :key="s" class="zeile">
        <span
          ><strong>{{ slotName(t, s) }}</strong> ({{ slotFrage(t, s) }}) {{ task.belegt?.[s].text }}</span
        >
        <button type="button" class="wahl" :aria-pressed="wahl['slot'] === s" @click="setzen({ slot: s })">
          <span v-if="wahl['slot'] === s" aria-hidden="true">➜ </span>{{ fuellen(t.waehlen, { slot: slotName(t, s) }) }}
        </button>
      </li>
    </ul>

    <ul v-else>
      <li v-for="b in task.karten" :key="b.id" class="zeile">
        <span>{{ b.text }}</span>
        <span class="knoepfe" role="group" :aria-label="b.text">
          <button
            v-for="typ in task.typen"
            :key="typ"
            type="button"
            class="wahl"
            :aria-pressed="wahl[b.id] === typ"
            @click="setzen({ ...wahl, [b.id]: typ })"
          >
            <span v-if="wahl[b.id] === typ" aria-hidden="true">➜ </span>{{ typName(t, typ) }}
          </button>
        </span>
      </li>
    </ul>

    <div v-if="task.modus === 'waage'" class="waage">
      <div class="balken" aria-hidden="true">
        <div class="stange" :style="{ transform: `rotate(${winkel}deg)` }"></div>
        <div class="fuss"></div>
      </div>
      <div class="schalen">
        <div v-for="seite in ['pro', 'contra']" :key="seite" class="schale">
          <p class="kopf">{{ seite === "pro" ? t.waagePro : t.waageContra }}</p>
          <ul>
            <li v-for="b in schale(seite)" :key="b.argumentId">{{ b.text }}</li>
          </ul>
        </div>
      </div>
      <p class="leise" aria-live="polite">{{ neigung }}</p>
    </div>
  </div>
</template>

<style scoped>
.baukasten ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.5rem;
}

.bau,
.schalen {
  display: grid;
  gap: 0.75rem;
}

@media (min-width: 30rem) {
  .bau,
  .schalen {
    grid-template-columns: 1fr 1fr;
  }
}

.reihe {
  list-style: none;
  margin: 0;
  padding: 0;
}

.gegen {
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  padding: 0.5rem 0.75rem;
  background: var(--page-surface);
}

.wahl:disabled {
  opacity: 0.4;
  cursor: default;
}

.kopf {
  font-weight: 700;
  margin: 0 0 0.4rem;
}

.karte,
.slot,
.wahl {
  min-height: 2.75rem;
  padding: 0.4rem 0.75rem;
  border: 1px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-surface);
  color: var(--page-text);
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.karte,
.slot {
  width: 100%;
}

.slot {
  display: flex;
  flex-direction: column;
  border: 2px dashed var(--page-border);
}

.slot.belegt {
  border-style: solid;
}

.karte[aria-pressed="true"],
.wahl[aria-pressed="true"] {
  background: var(--page-accent);
  color: var(--page-on-accent);
  border-color: var(--page-accent);
}

.quelle {
  display: block;
  color: var(--page-muted);
}

.karte[aria-pressed="true"] .quelle {
  color: var(--page-on-accent);
}

.leise {
  color: var(--page-muted);
}

.zeile {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;
  justify-content: space-between;
  padding: 0.5rem 0;
  border-bottom: 1px solid var(--page-border);
}

.zeile > span:first-child {
  flex: 1 1 16rem;
}

.knoepfe {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.direkt {
  margin-top: 0.4rem;
}

.balken {
  position: relative;
  height: 3.5rem;
}

.stange {
  position: absolute;
  left: 10%;
  right: 10%;
  top: 1rem;
  height: 0.4rem;
  border-radius: 0.2rem;
  background: var(--page-text);
}

.fuss {
  position: absolute;
  left: calc(50% - 0.2rem);
  top: 1rem;
  width: 0.4rem;
  height: 2.5rem;
  background: var(--page-text);
}

.schale {
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  padding: 0.4rem 0.6rem;
  background: var(--page-surface);
}

.schale ul {
  list-style: disc;
  padding-left: 1.1rem;
}
</style>
