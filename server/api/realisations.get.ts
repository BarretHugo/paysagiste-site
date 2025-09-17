import { getMongo } from '~/server/utils/mongo'
import Realisation from '~/server/models/Realisation'

export default defineEventHandler(async () => {
  await getMongo()
  const rows = await Realisation.find().sort({ createdAt: -1 }).lean()
  return rows
})
