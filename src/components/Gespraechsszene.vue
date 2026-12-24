<script setup lang="ts">
// Gespraechsszene, siehe Gespraechsszene.ts (Herkunft dort im Kopf).
import { computed, ref, watch } from "vue";
import { generate, szeneVon, type Answer } from "./Gespraechsszene.ts";

const props = defineProps<{
  /** @verbatim */
  modus: "finden" | "weiter";
  /** Szenen (Daten). */
  szenen: {
    /** @verbatim */
    id: string;
    frage: string;
    zeilen: { wer: string; text: string }[];
    zeile?: number;
    /** @verbatim */
    regel?: string;
    /** @verbatim */
    auch?: string;
    hinweis: string;
    saetze?: string[];
    gruende?: string[];
  }[];
  regeln?: {
    /** @verbatim */
    id: string;
    name: string;
  }[];
  texte: {
    regelFrage: string;
    satzFrage: string;
    grundFrage: string;
    gewaehlt: string;
    unbeantwortet: string;
    falschZeile: string;
    falschRegel: string;
    falschSatz: string;
    falschGrund: string;
  }[];
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const t = computed(() => props.texte[0]!);
const task = computed(() => generate(props.seed, props));
const szene = computed(() => szeneVon(props, task.value.szene));

const wahl = ref<Answer>({});
watch(
  () => props.seed,
  () => {
    wahl.value = {};
  },
);

function setzen(neu: Answer): void {
  wahl.value = neu;
  const x = task.value;
  const fertig =
    x.modus === "weiter"
      ? neu.satz !== undefined && neu.grund !== undefined
      : neu.zeile !== undefined && (x.regel === undefined || neu.regel !== undefined);
  emit("answer", fertig ? { ...neu } : undefined);
}
</script>

<template>
  <div class="szene">
    <p>{{ szene.frage }}</p>
    <ol class="blasen">
      <li v-for="(z, i) in szene.zeilen" :key="i">
        <button
          v-if="task.modus === 'finden'"
          type="button"
          class="blase"
          :aria-pressed="wahl.zeile === i + 1"
          @click="setzen({ ...wahl, zeile: i + 1 })"
        >
          <span v-if="wahl.zeile === i + 1" aria-hidden="true">➜ </span><strong>{{ z.wer }}:</strong> {{ z.text }}
        </button>
        <p v-else class="blase fest">
          <strong>{{ z.wer }}:</strong> {{ z.text }}
        </p>
      </li>
    </ol>
    <fieldset v-if="task.regel !== undefined">
      <legend>{{ t.regelFrage }}</legend>
      <button
        v-for="r in regeln"
        :key="r.id"
        type="button"
        class="wahl"
        :aria-pressed="wahl.regel === r.id"
        @click="setzen({ ...wahl, regel: r.id })"
      >
        <span v-if="wahl.regel === r.id" aria-hidden="true">➜ </span>{{ r.name }}
      </button>
    </fieldset>
    <template v-if="task.modus === 'weiter'">
      <fieldset>
        <legend>{{ t.satzFrage }}</legend>
        <button
          v-for="i in task.saetze"
          :key="i"
          type="button"
          class="wahl breit"
          :aria-pressed="wahl.satz === i"
          @click="setzen({ ...wahl, satz: i })"
        >
          <span v-if="wahl.satz === i" aria-hidden="true">➜ </span>{{ szene.saetze?.[i] }}
        </button>
      </fieldset>
      <fieldset>
        <legend>{{ t.grundFrage }}</legend>
        <button
          v-for="i in task.gruende"
          :key="i"
          type="button"
          class="wahl breit"
          :aria-pressed="wahl.grund === i"
          @click="setzen({ ...wahl, grund: i })"
        >
          <span v-if="wahl.grund === i" aria-hidden="true">➜ </span>{{ szene.gruende?.[i] }}
        </button>
      </fieldset>
    </template>
  </div>
</template>

<style scoped>
.blasen {
  list-style: none;
  margin: 0 0 1rem;
  padding: 0;
  display: grid;
  gap: 0.5rem;
}

.blasen li:nth-child(even) {
  margin-left: 1.5rem;
}

.blasen li:nth-child(odd) {
  margin-right: 1.5rem;
}

.blase,
.wahl {
  min-height: 2.75rem;
  padding: 0.5rem 0.75rem;
  border: 1px solid var(--page-border);
  border-radius: 0.75rem;
  background: var(--page-surface);
  color: var(--page-text);
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.blase {
  width: 100%;
  margin: 0;
}

.blase.fest {
  cursor: default;
}

fieldset {
  border: 0;
  margin: 0 0 1rem;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

legend {
  font-weight: 700;
  margin-bottom: 0.4rem;
}

.breit {
  width: 100%;
}

.blase[aria-pressed="true"],
.wahl[aria-pressed="true"] {
  background: var(--page-accent);
  color: var(--page-on-accent);
  border-color: var(--page-accent);
}
</style>
