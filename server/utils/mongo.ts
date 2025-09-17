// server/utils/mongo.ts
import mongoose from 'mongoose'
let conn: typeof mongoose | null = null

export async function getMongo() {
  if (conn && mongoose.connection.readyState === 1) return conn
  const { MONGO_URI } = useRuntimeConfig()
  if (!MONGO_URI) throw new Error('MONGO_URI manquant')
  conn = await mongoose.connect(MONGO_URI, { dbName: 'mathis_site' })
  return conn
}
