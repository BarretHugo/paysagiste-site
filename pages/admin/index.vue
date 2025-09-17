<script setup lang="ts">
async function logout(){ await $fetch('/api/admin/logout',{method:'POST'}); navigateTo('/login') }
</script>

<template>
  <main class="max-w-6xl mx-auto px-4 py-8">
    <h1 class="text-2xl font-bold">Admin</h1>
    <nav class="mt-6 flex gap-3">
      <NuxtLink to="/admin/services" class="px-3 py-2 border rounded">Services</NuxtLink>
      <NuxtLink to="/admin/realisations" class="px-3 py-2 border rounded">Réalisations</NuxtLink>
      <NuxtLink to="/admin/textes" class="px-3 py-2 border rounded">Textes du site</NuxtLink>
      <button @click="logout" class="ml-auto px-3 py-2 border rounded">Se déconnecter</button>
    </nav>
  </main>
</template>
