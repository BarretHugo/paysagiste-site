import { readMultipartFormData } from 'h3'
import { join } from 'node:path'
import { promises as fs } from 'node:fs'

export default defineEventHandler(async (event) => {
  // (protégé par server/middleware/require-admin.ts)
  const form = await readMultipartFormData(event)
  const file = form?.find(f => f.type && f.filename)
  if (!file) throw createError({ statusCode: 400, statusMessage: 'Aucun fichier reçu' })

  const uploadsDir = join(process.cwd(), 'public', 'uploads')
  await fs.mkdir(uploadsDir, { recursive: true })

  // nom de fichier simple: timestamp + original
  const safeName = `${Date.now()}-${file.filename!.replace(/[^\w.\-]/g, '_')}`
  const dest = join(uploadsDir, safeName)
  await fs.writeFile(dest, file.data)

  // URL publique
  return { url: `/uploads/${safeName}` }
})
