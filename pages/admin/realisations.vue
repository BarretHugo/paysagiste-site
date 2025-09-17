<!-- pages/admin/realisations.vue -->
<script setup lang="ts">
type Realisation = { _id?:string; title:string; location?:string; year?:number; images?:string[]; tags?:string[] }
const { data: items } = await useFetch<Realisation[]>('/api/admin/realisations', { credentials:'include' })
</script>

<template>
  <main class="max-w-6xl mx-auto px-4 py-8">
    <div class="flex items-center gap-3">
      <NuxtLink to="/admin" class="text-sm px-2 py-1 border rounded hover:bg-gray-50">← Retour admin</NuxtLink>
      <h1 class="text-xl font-semibold">Réalisations</h1>
    </div>
    <pre class="mt-6 bg-gray-50 p-4 rounded border overflow-auto text-sm">{{ items }}</pre>
    <!-- On améliorera l’UI comme pour Services après validation des routes -->
  </main>
</template>
