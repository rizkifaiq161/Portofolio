<script setup>
import { projects } from '../data/profile'
import SiteMock from './SiteMock.vue'

const linkLabels = { live: 'Visit live site', code: 'Source code', case: 'Case study' }
const pad = (n) => String(n).padStart(2, '0')
const hasLinks = (p) => Object.values(p.links).some(Boolean)
</script>

<template>
  <section id="work" class="sec">
    <div class="wrap">
      <header class="sec-head" v-reveal>
        <p class="label">01 — Selected work</p>
        <h2 class="sec-title">Things I've <em>shipped</em> <sup>({{ pad(projects.length) }})</sup></h2>
      </header>

      <div class="work-stack">
        <article
          v-for="(p, i) in projects"
          :key="p.slug"
          class="work"
          :style="{ '--n': i, '--pa': p.accent }"
        >
          <div class="work-info">
            <div class="work-top">
              <span class="work-num">{{ pad(i + 1) }}</span>
              <span class="label">{{ p.kind }}</span>
              <span class="label work-year">{{ p.year }}</span>
            </div>
            <h3 class="work-title">{{ p.title }}</h3>
            <p class="work-summary">{{ p.summary }}</p>
            <p class="work-desc">{{ p.description }}</p>
            <ul class="work-hl">
              <li v-for="h in p.highlights" :key="h">{{ h }}</li>
            </ul>
            <div class="work-foot">
              <ul class="tags">
                <li v-for="s in p.stack" :key="s">{{ s }}</li>
              </ul>
              <p v-if="hasLinks(p)" class="work-links">
                <template v-for="(url, key) in p.links" :key="key">
                  <a v-if="url" :href="url" target="_blank" rel="noopener" class="arrow-link">
                    {{ linkLabels[key] }}
                    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" /></svg>
                  </a>
                </template>
              </p>
            </div>
          </div>
          <a
            class="work-shot"
            :href="p.links.live || p.links.code || undefined"
            target="_blank"
            rel="noopener"
            :aria-label="`Open ${p.title}`"
            :tabindex="p.links.live || p.links.code ? undefined : -1"
          >
            <SiteMock :project="p" />
          </a>
        </article>
      </div>
    </div>
  </section>
</template>
