<script setup>
import { designs } from '../data/profile'

const pad = (n) => String(n).padStart(2, '0')
</script>

<template>
  <section id="design" class="sec">
    <div class="wrap">
      <header class="sec-head sec-head-row" v-reveal>
        <div>
          <p class="label">02 — Design work</p>
          <h2 class="sec-title">Designed in <em>Figma</em> <sup>({{ pad(designs.length) }})</sup></h2>
        </div>
        <p class="sec-note">Product and interface design, from user flows to high-fidelity prototypes.</p>
      </header>

      <div class="designs">
        <article
          v-for="(d, i) in designs"
          :key="d.slug"
          class="design"
          :style="{ '--pa': d.accent }"
          v-reveal="i * 100"
        >
          <a class="design-cover" :href="d.figma" target="_blank" rel="noopener" :aria-label="`Open ${d.title} in Figma`">
            <img v-if="d.image" :src="d.image" :alt="`${d.title} screens`" loading="lazy" />

            <!-- Drawn phone mockup (used until a cover image is added) -->
            <div v-else class="phones" aria-hidden="true">
              <div class="phone phone-back">
                <div class="ph-screen">
                  <p class="ph-small">Ingredient summary</p>
                  <ul class="ph-checks">
                    <li><b>✓</b>Alcohol-free</li>
                    <li><b>✓</b>Fragrance-free</li>
                    <li><b>✓</b>Paraben-free</li>
                    <li class="no"><b>✕</b>Silicone-free</li>
                    <li><b>✓</b>Vegan</li>
                  </ul>
                  <div class="ph-meter"><span style="width: 72%"></span></div>
                </div>
              </div>
              <div class="phone phone-front">
                <div class="ph-screen">
                  <p class="ph-brand">{{ d.title }}</p>
                  <div class="ph-hero">
                    <small>Know your skin</small>
                    <strong>Let's personalize your profile</strong>
                    <span></span>
                  </div>
                  <div class="ph-chips"><span>Dry</span><span>Oily</span><span>Combination</span></div>
                  <div class="ph-doc"><i></i><div><strong>Consult a dermatologist</strong><small>10+ years experience · 5.0</small></div></div>
                  <div class="ph-nav"><span></span><span></span><span></span><span></span></div>
                </div>
              </div>
            </div>

            <span class="design-open">Open in Figma ↗</span>
          </a>

          <div class="design-info">
            <p class="label">{{ d.context }}<template v-if="d.year"> · {{ d.year }}</template></p>
            <h3 class="design-title">{{ d.title }}</h3>
            <p class="design-summary">{{ d.summary }}</p>
            <p class="design-desc">{{ d.description }}</p>
            <dl class="design-meta">
              <div><dt>Platform</dt><dd>{{ d.platform }}</dd></div>
              <div v-if="d.client"><dt>Partner</dt><dd>{{ d.client }}</dd></div>
            </dl>
            <ul class="work-hl">
              <li v-for="s in d.stats" :key="s">{{ s }}</li>
            </ul>
            <div class="design-foot">
              <ul class="tags">
                <li v-for="t in d.tools" :key="t">{{ t }}</li>
              </ul>
              <a :href="d.figma" target="_blank" rel="noopener" class="arrow-link">
                View in Figma
                <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" /></svg>
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
