<script setup>
import { awards, certificates } from '../data/profile'

const featured = awards.filter((a) => a.featured)
const rest = awards.filter((a) => !a.featured)
</script>

<template>
  <section id="awards" class="sec">
    <div class="wrap">
      <header class="sec-head" v-reveal>
        <p class="label">05 — Recognition</p>
        <h2 class="sec-title">Awards &amp; <em>certificates</em></h2>
      </header>

      <div class="awards">
        <article v-for="a in featured" :key="a.title" class="award-feature" v-reveal>
          <span class="award-big" aria-hidden="true">1<sup>st</sup></span>
          <div>
            <p class="label">{{ a.date }} · {{ a.event }}</p>
            <h3>{{ a.title }}</h3>
            <p class="award-by">{{ a.by }}</p>
          </div>
        </article>

        <ul class="award-list">
          <li v-for="(a, i) in rest" :key="a.title" v-reveal="(i % 3) * 60">
            <span class="award-date">{{ a.date }}</span>
            <div>
              <h3>{{ a.title }}</h3>
              <p>{{ a.event }} · {{ a.by }}</p>
            </div>
          </li>
        </ul>
      </div>

      <h3 class="label certs-h" v-reveal>Licenses &amp; certifications ({{ certificates.length }})</h3>
      <ul class="certs">
        <li v-for="(c, i) in certificates" :key="c.title" class="cert" v-reveal="(i % 3) * 70">
          <span class="cert-date">{{ c.date }}</span>
          <h4>{{ c.title }}</h4>
          <p>{{ c.by }}<template v-if="c.id"><br /><span class="cert-id">ID {{ c.id }}</span></template></p>
        </li>
      </ul>
    </div>
  </section>
</template>
