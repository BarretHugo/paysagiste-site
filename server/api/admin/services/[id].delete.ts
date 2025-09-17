import { getMongo } from '~/server/utils/mongo'
import Service from '~/server/models/Service'
export default defineEventHandler(async (event) => {
  await getMongo()
  const id = getRouterParam(event, 'id')!
  await Service.findByIdAndDelete(id)
  return { ok:true }
})
