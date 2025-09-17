// server/models/Realisation.ts
import mongoose, { Schema } from 'mongoose'
const schema = new Schema({
  title: { type: String, required: true },
  location: String,
  images: [String],
  tags: [String],
  year: Number
},{timestamps:true})
export default mongoose.models.Realisation || mongoose.model('Realisation', schema)
