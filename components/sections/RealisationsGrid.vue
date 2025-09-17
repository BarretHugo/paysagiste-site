<script setup lang="ts">
type Realisation = {
  _id?: string
  title: string
  location?: string
  images?: string[]
  tags?: string[]
  year?: number
}

// Typage explicite de useFetch
const { data: items, pending, error } = await useFetch<Realisation[]>('/api/realisations')
</script>

<template>
  <section class="py-12">
    <div class="max-w-5xl mx-auto px-4">
      <h2 class="text-2xl md:text-3xl font-bold">Nos réalisations</h2>
      <p class="text-gray-600 mt-2">Quelques chantiers récents.</p>

      <div v-if="pending" class="mt-8 text-gray-500">Chargement…</div>
      <div v-else-if="error" class="mt-8 text-red-600">Erreur de chargement</div>

      <!-- items est un Ref, Nuxt dé-référence en template, on sécurise avec ?? [] -->
      <div v-else class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        <article
          v-for="r in (items ?? [])"
          :key="r._id ?? r.title"
          class="rounded-xl border overflow-hidden"
        >
          <img
            v-if="r.images?.length"
            :src="r.images[0]"
            :alt="r.title"
            class="w-full h-48 object-cover"
          />
          <div class="p-4">
            <h3 class="font-semibold text-lg">{{ r.title }}</h3>
            <p class="text-sm text-gray-600" v-if="r.location">{{ r.location }}</p>
            <div class="mt-3 flex flex-wrap gap-2">
              <span
                v-for="t in (r.tags ?? [])"
                :key="t"
                class="text-xs px-2 py-1 rounded bg-gray-100"
              >#{{ t }}</span>
            </div>
          </div>
        </article>
      </div>

      <div class="mt-8">
        <NuxtLink to="/realisations" class="text-green-700 font-medium">Voir toutes les réalisations →</NuxtLink>
      </div>
    </div>
  </section>
</template>
