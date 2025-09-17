import { getMongo } from '~/server/utils/mongo'
import Service from '~/server/models/Service'
import Realisation from '~/server/models/Realisation'

export default defineEventHandler(async () => {
  await getMongo()

  await Service.deleteMany({})
  await Realisation.deleteMany({})

  await Service.insertMany([
    { title:'Création de jardins', slug:'creation-jardins', excerpt:'Conception paysagère sur-mesure.', coverUrl:'/images/services/creation.jpg' },
    { title:'Entretien', slug:'entretien', excerpt:'Tonte, taille, haies.', coverUrl:'/images/services/entretien.jpg' },
    { title:'Arrosage & clôtures', slug:'arrosage-clotures', excerpt:'Réseaux auto, clôtures.', coverUrl:'/images/services/arrosage.jpg' }
  ])

  await Realisation.insertMany([
    { title:'Jardin provençal à Aix', location:'Aix-en-Provence', images:['/images/realisations/aix-1.jpg'], tags:['provençal','oliviers'], year:2024 },
    { title:'Patio méditerranéen', location:'Toulon', images:['/images/realisations/patio-1.jpg'], tags:['terrasse','arrosage'], year:2025 }
  ])

  return { ok: true }
})
