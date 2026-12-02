<script setup>
// Browser window for a project: screenshot → live iframe → drawn mockup (in that order).
defineProps({
  project: { type: Object, required: true },
})
</script>

<template>
  <div class="mock" :style="{ '--pa': project.accent }">
    <div class="mock-bar">
      <i></i><i></i><i></i>
      <span class="mock-url">{{ project.url }}</span>
    </div>
    <div class="mock-body">
      <img v-if="project.image" :src="project.image" :alt="`Screenshot of ${project.title}`" loading="lazy" />

      <div v-else-if="project.live && project.links.live" class="mock-live">
        <iframe :src="project.links.live" :title="`${project.title} live preview`" loading="lazy" tabindex="-1"></iframe>
      </div>

      <!-- Drawn mockup: container company -->
      <div v-else-if="project.variant === 'container'" class="mk mk-container" aria-hidden="true">
        <div class="mk-nav"><b>RMG</b><span></span><span></span><span></span><em>Minta Penawaran</em></div>
        <div class="mk-hero">
          <div class="mk-copy">
            <small>Jakarta Utara</small>
            <strong>Container siap pakai, dibuat sesuai kebutuhan.</strong>
            <p><em></em><em class="ghost"></em></p>
          </div>
          <div class="mk-box">
            <div class="mk-box-front"><span v-for="n in 9" :key="n"></span></div>
            <div class="mk-box-side"></div>
          </div>
          <div class="mk-count">01 / 06</div>
        </div>
        <div class="mk-row">
          <span>Dry</span><span>Office</span><span>Reefer</span><span>Modifikasi</span>
        </div>
      </div>

      <!-- Drawn mockup: hotspot map -->
      <div v-else-if="project.variant === 'map'" class="mk mk-map" aria-hidden="true">
        <div class="mk-nav"><b>KarhutlaTracker</b><span></span><span></span></div>
        <div class="mk-map-body">
          <div class="mk-panel">
            <small>Titik api · 24 jam</small>
            <strong>1.284</strong>
            <div class="mk-bars"><i style="height: 30%"></i><i style="height: 55%"></i><i style="height: 40%"></i><i style="height: 80%"></i><i style="height: 65%"></i><i style="height: 95%"></i><i style="height: 70%"></i></div>
            <small>Kualitas udara</small>
            <div class="mk-aqi"><span></span></div>
          </div>
          <div class="mk-geo">
            <span class="isl i1"></span><span class="isl i2"></span><span class="isl i3"></span>
            <span class="isl i4"></span><span class="isl i5"></span><span class="isl i6"></span>
            <i class="hs" style="left: 18%; top: 38%"></i>
            <i class="hs" style="left: 24%; top: 46%; --s: 0.6"></i>
            <i class="hs" style="left: 40%; top: 42%"></i>
            <i class="hs" style="left: 45%; top: 52%; --s: 0.7"></i>
            <i class="hs" style="left: 36%; top: 58%; --s: 0.5"></i>
            <i class="hs" style="left: 63%; top: 40%; --s: 0.6"></i>
            <i class="hs" style="left: 86%; top: 55%; --s: 0.8"></i>
          </div>
        </div>
      </div>

      <!-- Drawn mockup: editorial page -->
      <div v-else class="mk mk-paper" aria-hidden="true">
        <div class="mk-nav"><b>RF</b><span></span><span></span><span></span></div>
        <strong>Websites that <em>look</em> right &amp; <em>work</em> right.</strong>
        <div class="mk-lines"><span></span><span></span><span class="short"></span></div>
        <div class="mk-row"><span></span><span></span><span></span><span></span></div>
      </div>
    </div>
  </div>
</template>
