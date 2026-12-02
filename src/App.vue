<script setup>
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import WorkSection from './components/WorkSection.vue'
import DesignSection from './components/DesignSection.vue'
import AboutSection from './components/AboutSection.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import AwardsSection from './components/AwardsSection.vue'
import ContactFooter from './components/ContactFooter.vue'
</script>

<template>
  <a class="skip" href="#work">Skip to content</a>
  <div class="grain" aria-hidden="true"></div>
  <NavBar />
  <main>
    <HeroSection />
    <WorkSection />
    <DesignSection />
    <AboutSection />
    <ExperienceSection />
    <AwardsSection />
  </main>
  <ContactFooter />
</template>
