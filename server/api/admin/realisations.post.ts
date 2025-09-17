import { getMongo } from '~/server/utils/mongo'
import Realisation from '~/server/models/Realisation'
export default defineEventHandler( async (event) => {
  await getMongo()
  const body = await readBody(event)
  return await Realisation.create(body)
})
