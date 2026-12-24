<script setup lang="ts">
// Gliederung (siehe Gliederung.ts): je Baustein eine Nummer wählen; darunter wächst die Gliederung.
import { computed, ref, watch } from "vue";
import { aufgabenText, generate, zeile, type Answer } from "./Gliederung.ts";

const props = defineProps<{
  /** @verbatim */
  muster: "linear" | "sanduhr" | "reissverschluss";
  themen: {
    /** @verbatim */
    id: string;
    frage: string;
    frageProW: string;
    frageContraW: string;
    einleitung: string;
    schluss: string;
    argumente: {
      /** @verbatim */
      id: string;
      text: string;
      /** @verbatim */
      seite: string;
      gewicht: number;
      warum: string;
    }[];
  }[];
  /** @verbatim */
  thema?: string;
  anzahl?: number;
  gewichtZeigen?: boolean;
  texte: {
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
  }[];
  seed: number;
  checked?: boolean;
}>();
const emit = defineEmits<{ answer: [value: Answer | undefined] }>();

const task = computed(() => generate(props.seed, props));
const t = computed(() => props.texte[0]!);
const wahl = ref<Answer>({});

watch(
  () => props.seed,
  () => {
    wahl.value = {};
    emit("answer", undefined);
  },
);

function setzen(id: string, nummer: string): void {
  const neu = { ...wahl.value };
  if (nummer === "") delete neu[id];
  else neu[id] = nummer;
  wahl.value = neu;
  emit("answer", Object.keys(neu).length === task.value.teile.length ? { ...neu } : undefined);
}

const vorschau = computed(() =>
  task.value.teile
    .filter((teil) => wahl.value[teil.id] !== undefined)
    .sort((a, b) => wahl.value[a.id]!.localeCompare(wahl.value[b.id]!, "de", { numeric: true })),
);
</script>

<template>
  <div class="gliederung">
    <p>{{ aufgabenText(task, props) }}</p>
    <ul class="teile">
      <li v-for="teil in task.teile" :key="teil.id">
        <label>
          <span class="text">{{ zeile(task, teil, props) }}</span>
          <select
            :value="wahl[teil.id] ?? ''"
            :aria-label="`${t.nummer}: ${teil.text}`"
            @change="setzen(teil.id, ($event.target as HTMLSelectElement).value)"
          >
            <option value="">{{ t.waehle }}</option>
            <option v-for="n in task.nummern" :key="n" :value="n">{{ n }}</option>
          </select>
        </label>
      </li>
    </ul>
    <div v-if="vorschau.length > 0" class="vorschau">
      <p class="kopf">{{ t.vorschau }}</p>
      <ul>
        <li v-for="teil in vorschau" :key="teil.id" :class="{ unter: wahl[teil.id]!.includes('.') }">
          <strong>{{ wahl[teil.id] }}</strong> {{ teil.text }}
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.gliederung ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.5rem;
}

.teile label {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;
  justify-content: space-between;
  padding: 0.5rem 0.75rem;
  border: 1px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-surface);
}

.text {
  flex: 1 1 14rem;
}

select {
  min-height: 2.75rem;
  padding: 0.3rem 0.5rem;
  font: inherit;
  color: var(--page-text);
  background: var(--page-background);
  border: 1px solid var(--page-border);
  border-radius: 0.4rem;
}

.vorschau {
  margin-top: 0.75rem;
  border-left: 3px solid var(--page-accent);
  padding-left: 0.75rem;
}

.kopf {
  font-weight: 700;
  margin: 0 0 0.4rem;
}

.unter {
  margin-left: 1.5rem;
}
</style>
