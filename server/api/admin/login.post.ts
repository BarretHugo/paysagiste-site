// /server/api/admin/login.post.ts
import { setCookie } from 'h3'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const body = await readBody<{ username:string; password:string }>(event)

  if (!body?.username || !body?.password)
    throw createError({ statusCode: 400, statusMessage: 'Missing credentials' })

  if (body.username !== config.ADMIN_USER || body.password !== config.ADMIN_PASS)
    throw createError({ statusCode: 401, statusMessage: 'Invalid credentials' })

  const crypto = await import('crypto')
  const token = crypto.createHmac('sha256', config.SESSION_SECRET)
    .update(config.ADMIN_USER)
    .digest('hex')

  setCookie(event, 'admin_session', token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production', // ok en dev
    path: '/',
    maxAge: 60 * 60 * 8,
  })

  return { ok: true }
})
