// server/models/Service.ts
import mongoose, { Schema } from 'mongoose'
const schema = new Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  excerpt: String,
  content: String,
  icon: String,
  coverUrl: String
},{timestamps:true})
export default mongoose.models.Service || mongoose.model('Service', schema)
