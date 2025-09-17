// /middleware/admin.global.ts
export default defineNuxtRouteMiddleware(async (to) => {
  if (!to.path.startsWith('/admin')) return
  try {
    await $fetch('/api/admin/ping', { credentials: 'include' })
  } catch {
    return navigateTo('/login')
  }
})
