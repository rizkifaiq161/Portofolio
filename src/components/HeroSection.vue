<script setup>
import { profile, facts, skills } from '../data/profile'

const marquee = skills.flatMap((g) => g.items).slice(0, 14)
</script>

<template>
  <section id="top" class="hero">
    <div class="wrap">
      <div class="hero-top">
        <p class="label in" style="--i: 0"><span class="live-dot"></span>{{ profile.status }}</p>
        <p class="label in" style="--i: 1">{{ profile.role }} — {{ profile.location }}</p>
      </div>

      <h1 class="display" :aria-label="`${profile.name}. Websites that look right and work right.`">
        <span class="line" aria-hidden="true"><span style="--i: 0">Websites that</span></span>
        <span class="line" aria-hidden="true"><span style="--i: 1"><em>look</em> right</span></span>
        <span class="line" aria-hidden="true"><span style="--i: 2">&amp; <em>work</em> right.</span></span>
      </h1>

      <div class="hero-bottom">
        <div class="hero-intro in" style="--i: 4">
          <div class="hero-avatar">
            <img v-if="profile.photo" :src="profile.photo" :alt="`Portrait of ${profile.name}`" />
            <span v-else aria-hidden="true">{{ profile.initials }}</span>
          </div>
          <p>
            <strong>Hi, I'm {{ profile.name }}.</strong>
            {{ profile.intro }}
          </p>
        </div>
        <div class="hero-cta in" style="--i: 5">
          <a class="btn btn-accent" href="#work">
            <span>View selected work</span>
            <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M10 4v12m0 0-5-5m5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
          </a>
          <a class="btn btn-line" :href="`mailto:${profile.email}`">Email me</a>
        </div>
      </div>

      <dl class="facts">
        <div v-for="(f, i) in facts" :key="f.label" class="fact in" :style="`--i: ${6 + i}`">
          <dt>{{ f.label }}</dt>
          <dd>{{ f.value }}</dd>
        </div>
      </dl>
    </div>

    <div class="ticker" aria-label="Skills">
      <div class="ticker-track">
        <ul>
          <li v-for="s in marquee" :key="s">{{ s }}</li>
        </ul>
        <ul aria-hidden="true">
          <li v-for="s in marquee" :key="`b-${s}`">{{ s }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>
