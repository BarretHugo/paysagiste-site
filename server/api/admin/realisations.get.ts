import { getMongo } from '~/server/utils/mongo'
import Realisation from '~/server/models/Realisation'
export default defineEventHandler(async () => {
  await getMongo()
  return await Realisation.find().sort({ createdAt: -1 }).lean()
})
