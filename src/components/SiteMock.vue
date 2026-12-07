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

      <!-- Drawn mockup: backend API + monitoring -->
      <div v-else-if="project.variant === 'api'" class="mk mk-api" aria-hidden="true">
        <div class="api-side">
          <p class="api-h">REST API <span>JWT</span></p>
          <ul class="api-routes">
            <li><b class="get">GET</b>/ingredients<i>200</i></li>
            <li><b class="post">POST</b>/recipes<i>201</i></li>
            <li><b class="get">GET</b>/schools/{id}/menus<i>200</i></li>
            <li><b class="put">PUT</b>/menus/{id}<i>200</i></li>
          </ul>
          <div class="api-cov">
            <span>Coverage</span>
            <strong>99%</strong>
            <div class="api-cov-bar"><i></i></div>
          </div>
        </div>
        <div class="api-main">
          <p class="api-h">Load test · k6 <span>Grafana</span></p>
          <div class="api-stats">
            <div><small>Virtual users</small><strong>60</strong></div>
            <div><small>Branch coverage</small><strong>91%</strong></div>
            <div><small>Bottleneck</small><strong class="warn">DB pool</strong></div>
          </div>
          <svg class="api-chart" viewBox="0 0 200 70" preserveAspectRatio="none">
            <polyline points="0,60 20,58 40,55 60,50 80,44 100,34 120,26 140,20 160,18 180,16 200,15" fill="none" class="l1" />
            <polyline points="0,62 20,61 40,60 60,59 80,57 100,54 120,50 140,47 160,45 180,44 200,43" fill="none" class="l2" />
            <line x1="0" y1="22" x2="200" y2="22" class="thr" />
          </svg>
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

<style scoped>
/* backend API + monitoring mockup */
.mk-api {
  display: grid;
  grid-template-columns: 42% 1fr;
  gap: 2.4cqi;
  padding: 3.2cqi;
  background: #111814;
  color: #d9e6de;
  font-family: var(--mono);
}
.api-side,
.api-main {
  border-radius: 1.6cqi;
  background: #18221c;
  border: 1px solid #25332a;
  padding: 2.4cqi;
  display: flex;
  flex-direction: column;
  gap: 1.8cqi;
  min-width: 0;
}
.api-h {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font: 500 1.7cqi/1 var(--mono);
  color: #8fb3a0;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
.api-h span {
  padding: 0.6cqi 1cqi;
  border-radius: 99px;
  background: #24382c;
  color: #7ee2a8;
  font-size: 1.4cqi;
}
.api-routes {
  display: grid;
  gap: 1.1cqi;
}
.api-routes li {
  display: flex;
  align-items: center;
  gap: 1.2cqi;
  font-size: 1.6cqi;
  white-space: nowrap;
  overflow: hidden;
}
.api-routes b {
  width: 5.4cqi;
  flex: none;
  padding: 0.5cqi 0;
  border-radius: 0.6cqi;
  text-align: center;
  font-size: 1.2cqi;
  color: #111814;
}
.api-routes .get { background: #7ee2a8; }
.api-routes .post { background: #f2c14e; }
.api-routes .put { background: #7fb2ff; }
.api-routes i {
  margin-left: auto;
  font-style: normal;
  color: #7ee2a8;
}
.api-cov {
  margin-top: auto;
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: end;
  gap: 1cqi;
}
.api-cov span {
  font-size: 1.4cqi;
  color: #8fb3a0;
  text-transform: uppercase;
}
.api-cov strong {
  font: 400 5.4cqi/1 var(--serif);
  color: #7ee2a8;
}
.api-cov-bar {
  grid-column: 1 / -1;
  height: 1.2cqi;
  border-radius: 99px;
  background: #24382c;
  overflow: hidden;
}
.api-cov-bar i {
  display: block;
  width: 99%;
  height: 100%;
  background: #7ee2a8;
}
.api-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.2cqi;
}
.api-stats div {
  padding: 1.4cqi;
  border-radius: 1cqi;
  background: #111814;
  display: grid;
  gap: 0.8cqi;
}
.api-stats small {
  font-size: 1.2cqi;
  color: #8fb3a0;
}
.api-stats strong {
  font: 600 2.4cqi/1 var(--sans);
  color: #eef6f1;
}
.api-stats .warn {
  color: #ff8a5b;
}
.api-chart {
  flex: 1;
  width: 100%;
  min-height: 0;
  border-radius: 1cqi;
  background: linear-gradient(#25332a 1px, transparent 1px) 0 0 / 100% 25%, #111814;
}
.api-chart .l1 {
  stroke: #ff8a5b;
  stroke-width: 1.6;
  vector-effect: non-scaling-stroke;
}
.api-chart .l2 {
  stroke: #7ee2a8;
  stroke-width: 1.6;
  vector-effect: non-scaling-stroke;
}
.api-chart .thr {
  stroke: #f2c14e;
  stroke-width: 1;
  stroke-dasharray: 4 3;
  vector-effect: non-scaling-stroke;
}
</style>
