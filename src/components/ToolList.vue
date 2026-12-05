<script setup>
// Shows a list of tools: logos first (name appears on hover), then any names
// that have no logo as small text tags.
// variant="tiles" → bigger tiles with the name underneath (Skills section)
// variant="icons" → compact logo row (project & design cards)
import { computed, ref } from 'vue'
import { iconFor } from '../data/icons'

const props = defineProps({
  items: { type: Array, required: true },
  variant: { type: String, default: 'icons' },
})

// Logos that failed to load fall back to text
const failed = ref(new Set())
const onError = (name) => {
  failed.value = new Set(failed.value).add(name)
}

const logos = computed(() => {
  // "Vue", "Vue 3" and "Vue Router" share a logo; show it once per list
  const seen = new Set()
  const out = []
  for (const n of props.items) {
    const icon = iconFor(n)
    if (!icon || failed.value.has(n) || seen.has(icon.src)) continue
    seen.add(icon.src)
    out.push({ name: n, ...icon })
  }
  return out
})
const textOnly = computed(() => props.items.filter((n) => !iconFor(n) || failed.value.has(n)))
</script>

<template>
  <div class="toollist" :class="`toollist-${variant}`">
    <ul v-if="logos.length" class="tools">
      <li v-for="t in logos" :key="t.name" class="tool" :data-label="t.name">
        <img
          :src="t.src"
          :alt="t.name"
          :class="{ 'invert-dark': t.invertDark }"
          width="28"
          height="28"
          loading="lazy"
          decoding="async"
          @error="onError(t.name)"
        />
        <span v-if="variant === 'tiles'" class="tool-name">{{ t.name }}</span>
      </li>
    </ul>
    <ul v-if="textOnly.length" class="tags">
      <li v-for="n in textOnly" :key="n">{{ n }}</li>
    </ul>
  </div>
</template>

<style scoped>
/* Styles live here so the component works on its own */
.toollist .tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}
.toollist {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}
.tools {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.tool {
  position: relative;
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  border-radius: 12px;
  border: 1px solid var(--line);
  background: var(--card);
  transition: transform 0.35s var(--ease), border-color 0.25s, box-shadow 0.35s;
}
.tool img {
  width: 22px;
  height: 22px;
  object-fit: contain;
}
.tool:hover {
  transform: translateY(-3px);
  border-color: var(--ink);
  box-shadow: var(--shadow);
}
/* name tooltip */
.tool::after {
  content: attr(data-label);
  position: absolute;
  left: 50%;
  bottom: calc(100% + 8px);
  translate: -50% 4px;
  padding: 0.4rem 0.6rem;
  border-radius: 6px;
  background: var(--ink);
  color: var(--paper);
  font: 500 0.68rem/1 var(--mono);
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.2s, translate 0.3s var(--ease);
  z-index: 5;
}
.tool:hover::after {
  opacity: 1;
  translate: -50% 0;
}
:root[data-theme='dark'] .invert-dark {
  filter: invert(1);
}
/* tiles: bigger, name underneath (Skills) */
.toollist-tiles .tools {
  gap: 0.5rem;
}
.toollist-tiles .tool {
  width: 86px;
  height: auto;
  padding: 0.9rem 0.35rem 0.55rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.55rem;
  border-radius: 16px;
}
.toollist-tiles .tool img {
  width: 30px;
  height: 30px;
}
.toollist-tiles .tool::after {
  content: none;
}
.tool-name {
  font: 500 0.62rem/1.25 var(--mono);
  color: var(--muted);
  text-align: center;
  max-width: 100%;
  min-height: 2.5em;
  overflow-wrap: anywhere;
}
.toollist-tiles .tool:hover .tool-name {
  color: var(--ink);
}
</style>
