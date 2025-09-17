<script setup lang="ts">
import HeroSimple from '~/components/sections/HeroSimple.vue'
import ServicesGrid from '~/components/sections/ServicesGrid.vue'
import RealisationsGrid from '~/components/sections/RealisationsGrid.vue'

const hero = {
  title: 'Mathis Paysagiste',
  subtitle: 'Création & entretien de jardins en Provence'
}
</script>

<template>
  <div>
    <HeroSimple :title="hero.title" :subtitle="hero.subtitle" />
    <ServicesGrid class="mt-8" />
    <RealisationsGrid class="mt-8" />
  </div>
</template>
