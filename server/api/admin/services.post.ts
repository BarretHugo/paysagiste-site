import { getMongo } from '~/server/utils/mongo'
import Service from '~/server/models/Service'
export default defineEventHandler( async (event) => {
  await getMongo()
  const body = await readBody(event)
  return await Service.create(body)
})
