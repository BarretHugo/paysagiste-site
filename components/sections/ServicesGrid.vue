<script setup lang="ts">
type Service = {
  _id?: string
  title: string
  slug: string
  excerpt?: string
  icon?: string
  coverUrl?: string
}

const { data: services, pending, error } = await useFetch<Service[]>('/api/services')
</script>

<template>
  <section class="py-12 md:py-16">
    <div class="max-w-5xl mx-auto px-4">
      <h2 class="text-2xl md:text-3xl font-bold">Nos services</h2>
      <p class="text-gray-600 mt-2">Du croquis jusqu’à l’entretien régulier.</p>

      <div v-if="pending" class="mt-8 text-gray-500">Chargement…</div>
      <div v-else-if="error" class="mt-8 text-red-600">Erreur</div>

      <div v-else class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        <article v-for="s in (services ?? [])" :key="s._id ?? s.slug" class="rounded-xl border p-5">
          <h3 class="font-semibold text-lg">{{ s.title }}</h3>
          <p class="text-gray-600 mt-2">{{ s.excerpt }}</p>
          <img v-if="s.coverUrl" :src="s.coverUrl" class="mt-3 rounded-lg object-cover w-full h-40" />
          <NuxtLink :to="`/services#${s.slug}`" class="inline-block mt-4 text-green-700 font-medium">
            En savoir plus →
          </NuxtLink>
        </article>
      </div>
    </div>
  </section>
</template>
