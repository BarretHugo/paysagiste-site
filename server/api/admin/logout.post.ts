// /server/api/admin/logout.post.ts
import { setCookie } from 'h3'
export default defineEventHandler((event) => {
  setCookie(event, 'admin_session', '', { httpOnly:true, sameSite:'lax', path:'/', maxAge:0 })
  return { ok:true }
})
