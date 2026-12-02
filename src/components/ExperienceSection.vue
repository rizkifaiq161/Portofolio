<script setup>
import { experience } from '../data/profile'

const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const now = new Date()
const NOW = [now.getFullYear(), now.getMonth() + 1]

const fmt = (p) => `${MON[p[1] - 1]} ${p[0]}`
function duration(s, e) {
  const end = e || NOW
  const m = (end[0] - s[0]) * 12 + (end[1] - s[1]) + 1
  const y = Math.floor(m / 12)
  const r = m % 12
  return [y ? `${y} yr${y > 1 ? 's' : ''}` : '', r ? `${r} mo${r > 1 ? 's' : ''}` : ''].filter(Boolean).join(' ')
}

const rows = experience.map((x) => ({
  ...x,
  dates: `${fmt(x.s)} — ${x.e ? fmt(x.e) : 'Present'}`,
  length: duration(x.s, x.e),
  current: !x.e,
}))
</script>

<template>
  <section id="experience" class="sec">
    <div class="wrap">
      <header class="sec-head" v-reveal>
        <p class="label">03 — Experience</p>
        <h2 class="sec-title">Work, <em>design</em> &amp; community</h2>
      </header>

      <ol class="xp">
        <li v-for="(x, i) in rows" :key="x.role + x.org" class="xp-row" :class="{ 'is-current': x.current }" v-reveal="(i % 4) * 60">
          <span class="xp-dates">
            <span v-if="x.current" class="live-dot" aria-hidden="true"></span>{{ x.dates }}
          </span>
          <div class="xp-main">
            <h3>{{ x.role }}</h3>
            <p class="xp-org">{{ x.org }}<template v-if="x.place"> · {{ x.place }}</template></p>
            <p v-if="x.note" class="xp-note">{{ x.note }}</p>
          </div>
          <ul class="xp-tags">
            <li v-if="x.type">{{ x.type }}</li>
            <li v-if="x.mode">{{ x.mode }}</li>
          </ul>
          <span class="xp-len">{{ x.length }}</span>
        </li>
      </ol>
    </div>
  </section>
</template>
