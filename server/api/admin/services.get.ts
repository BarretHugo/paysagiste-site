import { getMongo } from '~/server/utils/mongo'
import Service from '~/server/models/Service'
export default defineEventHandler(async () => {
  await getMongo()
  return await Service.find().sort({ createdAt: -1 }).lean()
})
