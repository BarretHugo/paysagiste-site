// /server/middleware/require-admin.ts
export default defineEventHandler(async (event) => {
  const path = event.path || ''

  // On ne protège QUE les routes /api/admin/*,
  // ET on laisse passer login & logout & ping
  if (!path.startsWith('/api/admin/')) return
  if (path === '/api/admin/login' || path === '/api/admin/logout') return
  // ping doit être protégé (il sert de check), donc on NE le skip PAS

  const config = useRuntimeConfig()
  const token = getCookie(event, 'admin_session')
  if (!token) throw createError({ statusCode: 401, statusMessage: 'Unauthorized' })

  const crypto = await import('crypto')
  const expected = crypto.createHmac('sha256', config.SESSION_SECRET)
    .update(config.ADMIN_USER)
    .digest('hex')

  if (token !== expected) throw createError({ statusCode: 401, statusMessage: 'Unauthorized' })
})
