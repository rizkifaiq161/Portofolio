<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { profile } from '../data/profile'
import { useTheme } from '../composables/useTheme'
import { useClock } from '../composables/useClock'

const { theme, toggle } = useTheme()
const time = useClock(profile.timezone)

const links = [
  { href: '#work', label: 'Work' },
  { href: '#design', label: 'Design' },
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#awards', label: 'Awards' },
  { href: '#contact', label: 'Contact' },
]

const scrolled = ref(false)
const progress = ref(0)
const open = ref(false)

function onScroll() {
  const doc = document.documentElement
  scrolled.value = doc.scrollTop > 12
  const max = doc.scrollHeight - doc.clientHeight
  progress.value = max > 0 ? doc.scrollTop / max : 0
}
function close() {
  open.value = false
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header class="nav" :class="{ 'is-scrolled': scrolled, 'is-open': open }">
    <div class="nav-progress" :style="{ transform: `scaleX(${progress})` }" aria-hidden="true"></div>
    <div class="wrap nav-inner">
      <a class="nav-name" href="#top" @click="close">
        <span class="nav-mark" aria-hidden="true">{{ profile.initials }}</span>
        <span class="nav-full">{{ profile.name }}</span>
      </a>

      <nav id="nav-links" class="nav-links" aria-label="Sections">
        <a v-for="(l, i) in links" :key="l.href" :href="l.href" @click="close">
          <sup>0{{ i + 1 }}</sup>{{ l.label }}
        </a>
      </nav>

      <div class="nav-right">
        <span class="nav-clock" :title="`Local time in ${profile.location}`">JKT {{ time }}</span>
        <button
          class="nav-btn"
          type="button"
          :aria-label="theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'"
          @click="toggle"
        >
          <span class="theme-dot" aria-hidden="true"></span>
          <span class="nav-btn-text">{{ theme === 'dark' ? 'Light' : 'Dark' }}</span>
        </button>
        <button
          class="nav-btn menu-btn"
          type="button"
          aria-controls="nav-links"
          :aria-expanded="open ? 'true' : 'false'"
          @click="open = !open"
        >
          {{ open ? 'Close' : 'Menu' }}
        </button>
      </div>
    </div>
  </header>
</template>
