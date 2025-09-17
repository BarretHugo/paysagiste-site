// server/api/contact.post.ts
import { getMongo } from '~/server/utils/mongo'
import MessageContact from '~/server/models/MessageContact'

export default defineEventHandler(async (event) => {
  await getMongo()
  const body = await readBody(event)
  if (!body?.name || !body?.email || !body?.message) {
    throw createError({ statusCode: 400, statusMessage: 'Champs requis manquants' })
  }
  const saved = await MessageContact.create({
    name: body.name,
    email: body.email,
    phone: body.phone,
    subject: body.subject,
    message: body.message,
    source: 'site'
  })
  return { ok: true, id: saved._id }
})
