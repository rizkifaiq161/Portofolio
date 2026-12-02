<script setup>
import { profile, skills, education } from '../data/profile'
</script>

<template>
  <section id="about" class="sec">
    <div class="wrap">
      <div class="about">
        <div class="about-side" v-reveal>
          <p class="label">02 — About</p>
          <div class="about-photo">
            <img v-if="profile.photo" :src="profile.photo" :alt="`Portrait of ${profile.name}`" />
            <span v-else aria-hidden="true">{{ profile.initials }}</span>
          </div>
          <dl class="about-meta">
            <div><dt>Studying</dt><dd>{{ education.degree }}<br /><span>{{ education.school }}, {{ education.years }}</span></dd></div>
            <div><dt>Based in</dt><dd>{{ profile.location }}</dd></div>
          </dl>
        </div>

        <div class="about-main">
          <p class="statement" v-reveal>
            <template v-for="(part, i) in profile.statement" :key="i">
              <em v-if="part.em">{{ part.t }}</em>
              <template v-else>{{ part.t }}</template>
            </template>
          </p>

          <ol class="services">
            <li v-for="(s, i) in profile.services" :key="s.title" v-reveal="i * 90">
              <span class="services-n">({{ i + 1 }})</span>
              <h3>{{ s.title }}</h3>
              <p>{{ s.text }}</p>
            </li>
          </ol>

          <div class="skills" v-reveal>
            <div v-for="g in skills" :key="g.group" class="skill-group">
              <h3 class="label">{{ g.group }}</h3>
              <ul class="tags">
                <li v-for="s in g.items" :key="s">{{ s }}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
