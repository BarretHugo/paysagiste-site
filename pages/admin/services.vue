<script setup lang="ts">
type Service = { _id?:string; title:string; slug:string; excerpt?:string; coverUrl?:string }
const { data: items, refresh } = await useFetch<Service[]>('/api/admin/services')
const form = reactive<Service>({ title:'', slug:'', excerpt:'', coverUrl:'' })
const editingId = ref<string|undefined>()
const msg = ref('')

async function uploadFile(file: File) {
  const fd = new FormData()
  fd.append('file', file)
  const res = await $fetch<{url:string}>('/api/admin/upload', {
    method:'POST', body: fd, credentials:'include'
  })
  form.coverUrl = res.url
}

function onDrop(e: DragEvent) {
  e.preventDefault()
  const f = e.dataTransfer?.files?.[0]
  if (f) uploadFile(f)
}
function onPick(e: Event) {
  const f = (e.target as HTMLInputElement).files?.[0]
  if (f) uploadFile(f)
}

async function save(){
  msg.value = ''
  if (editingId.value) {
    await $fetch(`/api/admin/services/${editingId.value}`, { method:'PUT', body: form, credentials:'include' })
  } else {
    await $fetch('/api/admin/services', { method:'POST', body: form, credentials:'include' })
  }
  Object.assign(form, { title:'', slug:'', excerpt:'', coverUrl:'' })
  editingId.value = undefined
  await refresh()
  msg.value = 'Enregistré ✅'
}
function edit(s:Service){ Object.assign(form, s); editingId.value = s._id }
async function del(id:string){ if(confirm('Supprimer ?')){ await $fetch(`/api/admin/services/${id}`,{method:'DELETE', credentials:'include'}); await refresh() } }
</script>

<template>
  <main class="max-w-6xl mx-auto px-4 py-8">
    <!-- Barre titre + retour admin -->
    <div class="flex items-center gap-3">
      <NuxtLink to="/admin" class="text-sm px-2 py-1 border rounded hover:bg-gray-50">← Retour admin</NuxtLink>
      <h1 class="text-xl font-semibold">Services</h1>
    </div>

    <div class="mt-6 grid md:grid-cols-2 gap-8">
      <section class="border rounded-xl p-5">
        <h2 class="font-semibold mb-3">{{ editingId ? 'Modifier un service' : 'Créer un service' }}</h2>

        <div
          class="mb-3 rounded-lg border-2 border-dashed p-4 text-sm text-gray-600 hover:bg-gray-50"
          @dragover.prevent
          @drop="onDrop"
        >
          Glissez-déposez une image ici ou
          <label class="underline cursor-pointer">
            choisissez un fichier
            <input type="file" class="hidden" accept="image/*" @change="onPick" />
          </label>
          <div v-if="form.coverUrl" class="mt-3">
            <img :src="form.coverUrl" class="h-28 rounded object-cover" />
          </div>
        </div>

        <input v-model="form.title" placeholder="Titre" class="input"/>
        <input v-model="form.slug" placeholder="Slug" class="input mt-2"/>
        <input v-model="form.excerpt" placeholder="Extrait" class="input mt-2"/>
        <!-- coverUrl visible si besoin de corriger à la main -->
        <input v-model="form.coverUrl" placeholder="URL image" class="input mt-2"/>

        <button @click="save" class="btn mt-3">Enregistrer</button>
        <p class="text-sm mt-2" :class="msg.includes('✅') ? 'text-green-700' : 'text-red-600'">{{ msg }}</p>
      </section>

      <section>
        <ul class="divide-y border rounded-xl">
          <li v-for="s in (items ?? [])" :key="s._id" class="p-4 flex items-center gap-3">
            <img v-if="s.coverUrl" :src="s.coverUrl" class="w-16 h-12 object-cover rounded"/>
            <div class="flex-1">
              <div class="font-medium">{{ s.title }}</div>
              <div class="text-xs text-gray-500">/{{ s.slug }}</div>
            </div>
            <button class="px-2 py-1 border rounded" @click="edit(s)">Éditer</button>
            <button class="px-2 py-1 border rounded" @click="del(s._id!)">Supprimer</button>
          </li>
        </ul>
      </section>
    </div>
  </main>
</template>

<style scoped>
.input{ @apply w-full border rounded p-3; }
.btn{ @apply px-4 py-2 rounded bg-black text-white; }
</style>
