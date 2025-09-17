import { getMongo } from '~/server/utils/mongo'
import SiteText from '~/server/models/SideText'


export default defineEventHandler(async () => {
  await getMongo()
  return await SiteText.find().lean()
})
