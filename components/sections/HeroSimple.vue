<script setup lang="ts">
defineProps<{ title?: string; subtitle?: string }>()
</script>

<template>
  <section class="py-12 text-center">
    <div class="max-w-5xl mx-auto px-4">
      <h1 class="text-4xl font-bold mb-2">{{ title }}</h1>
      <p class="text-lg text-gray-600 mb-6">{{ subtitle }}</p>
      <div class="flex gap-3 justify-center">
        <NuxtLink to="/realisations" class="px-4 py-2 rounded-lg border bg-white font-semibold">
          Voir les réalisations
        </NuxtLink>
        <NuxtLink to="/contact" class="px-4 py-2 rounded-lg bg-black text-white font-semibold">
          Demander un contact
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
