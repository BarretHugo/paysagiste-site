// server/models/MessageContact.ts
import mongoose, { Schema } from 'mongoose'
const schema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: String,
  subject: String,
  message: { type: String, required: true },
  source: { type: String, default: 'site' }
},{timestamps:true})
export default mongoose.models.MessageContact || mongoose.model('MessageContact', schema)
