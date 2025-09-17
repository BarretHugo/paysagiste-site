<!-- pages/services.vue -->
<script setup lang="ts">
const { data: services, pending, error } = await useFetch('/api/services')
</script>

<template>
  <main class="py-12">
    <div class="max-w-5xl mx-auto px-4">
      <h1 class="text-3xl font-bold">Services</h1>
      <p class="text-gray-600 mt-2">Du croquis jusqu’à l’entretien régulier.</p>

      <div v-if="pending" class="mt-8 text-gray-500">Chargement…</div>
      <div v-else-if="error" class="mt-8 text-red-600">Erreur</div>

      <div v-else class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        <article v-for="s in services" :key="s._id" :id="s.slug" class="rounded-xl border p-5">
          <h2 class="font-semibold text-lg">{{ s.title }}</h2>
          <p class="text-gray-600 mt-2">{{ s.excerpt }}</p>
          <img v-if="s.coverUrl" :src="s.coverUrl" class="mt-3 rounded-lg object-cover w-full h-40" />
          <p v-if="s.content" class="mt-4 text-sm leading-relaxed whitespace-pre-line">
            {{ s.content }}
          </p>
        </article>
      </div>
    </div>
  </main>
</template>
