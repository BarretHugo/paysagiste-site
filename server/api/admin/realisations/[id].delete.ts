import { getMongo } from '~/server/utils/mongo'
import Realisation from '~/server/models/Realisation'
export default defineEventHandler(async (event) => {
  await getMongo()
  const id = getRouterParam(event, 'id')!
  await Realisation.findByIdAndDelete(id)
  return { ok:true }
})
