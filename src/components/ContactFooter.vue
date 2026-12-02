<script setup>
import { ref } from 'vue'
import { profile } from '../data/profile'
import { useClock } from '../composables/useClock'

const time = useClock(profile.timezone)
const year = new Date().getFullYear()

const label = ref('Copy')
let timer
async function copy() {
  try {
    await navigator.clipboard.writeText(profile.email)
    label.value = 'Copied'
  } catch (e) {
    label.value = 'Ctrl+C'
  }
  clearTimeout(timer)
  timer = setTimeout(() => (label.value = 'Copy'), 2000)
}
</script>

<template>
  <footer id="contact" class="contact">
    <div class="wrap">
      <p class="label" v-reveal>06 — Contact</p>
      <h2 class="contact-title" v-reveal>Have a site in mind?<br /><em>Let's build it.</em></h2>

      <div class="contact-mail" v-reveal>
        <a class="contact-email" :href="`mailto:${profile.email}`">
          {{ profile.email }}
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" /></svg>
        </a>
        <button class="btn btn-line btn-sm" type="button" aria-live="polite" @click="copy">{{ label }}</button>
      </div>

      <div class="contact-grid" v-reveal>
        <div>
          <h3 class="label">Elsewhere</h3>
          <ul class="contact-links">
            <li><a :href="profile.linkedin" target="_blank" rel="noopener" class="arrow-link">LinkedIn</a></li>
            <li><a :href="profile.github" target="_blank" rel="noopener" class="arrow-link">GitHub</a></li>
          </ul>
        </div>
        <div>
          <h3 class="label">Local time</h3>
          <p class="contact-time">{{ time }} <span>WIB · {{ profile.location }}</span></p>
        </div>
        <div>
          <h3 class="label">Status</h3>
          <p><span class="live-dot"></span>{{ profile.status }}</p>
        </div>
      </div>

      <div class="footer-bar">
        <span>© {{ year }} {{ profile.name }}</span>
        <span>Designed &amp; built in Jakarta with Vue + Vite</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </div>
    <p class="footer-giant" aria-hidden="true">{{ profile.firstName }}<em>.</em></p>
  </footer>
</template>
