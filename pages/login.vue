<!-- /pages/login.vue -->
<script setup lang="ts">
const form = reactive({ username:'', password:'' })
const error = ref('')

async function submit() {
  error.value = ''
  try {
    await $fetch('/api/admin/login', {
      method: 'POST',
      body: form,
      credentials: 'include', // <-- important pour recevoir le cookie
    })
    return navigateTo('/admin')
  } catch (e:any) {
    error.value = e?.statusMessage || 'Erreur de connexion'
  }
}
</script>

<template>
  <main class="min-h-[60vh] grid place-items-center px-4">
    <form @submit.prevent="submit" class="w-full max-w-sm border rounded-xl p-6 space-y-3">
      <h1 class="text-xl font-semibold">Connexion admin</h1>
      <input v-model="form.username" placeholder="Identifiant" class="w-full border rounded p-3"/>
      <input v-model="form.password" type="password" placeholder="Mot de passe" class="w-full border rounded p-3"/>
      <button class="w-full px-4 py-2 rounded bg-black text-white">Se connecter</button>
      <p v-if="error" class="text-red-600 text-sm">{{ error }}</p>
    </form>
  </main>
</template>
