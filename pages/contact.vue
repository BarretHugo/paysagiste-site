<!-- pages/contact.vue -->
<script setup lang="ts">
const form = reactive({
  name: '', email: '', phone: '', subject: '', message: ''
})
const state = reactive({ sent: false, error: '' })

async function submitForm() {
  state.error = ''
  try {
    if (!form.name || !form.email || !form.message) {
      state.error = 'Nom, email et message sont requis.'
      return
    }
    const res = await $fetch('/api/contact', { method: 'POST', body: form })
    state.sent = !!res?.ok
  } catch (e:any) {
    state.error = 'Erreur lors de l’envoi.'
  }
}
</script>

<template>
  <main class="py-12">
    <div class="max-w-xl mx-auto px-4">
      <h1 class="text-3xl font-bold">Contact</h1>
      <p class="text-gray-600 mt-2">Parlez-nous de votre projet.</p>

      <form class="mt-8 space-y-4" @submit.prevent="submitForm">
        <input v-model="form.name" type="text" placeholder="Votre nom" class="w-full border rounded-lg p-3" />
        <input v-model="form.email" type="email" placeholder="Votre email" class="w-full border rounded-lg p-3" />
        <input v-model="form.phone" type="text" placeholder="Téléphone (optionnel)" class="w-full border rounded-lg p-3" />
        <input v-model="form.subject" type="text" placeholder="Sujet (optionnel)" class="w-full border rounded-lg p-3" />
        <textarea v-model="form.message" rows="6" placeholder="Votre message" class="w-full border rounded-lg p-3"></textarea>

        <button class="px-5 py-3 rounded-lg bg-black text-white font-semibold">Envoyer</button>

        <p v-if="state.error" class="text-red-600">{{ state.error }}</p>
        <p v-if="state.sent" class="text-green-700">Message envoyé. Nous revenons vers vous rapidement.</p>
      </form>
    </div>
  </main>
</template>
