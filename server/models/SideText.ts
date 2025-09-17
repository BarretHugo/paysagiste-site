import mongoose, { Schema } from 'mongoose'

const SiteTextSchema = new Schema({
  key: { type: String, required: true, unique: true },
  value: { type: String, required: true }
}, { timestamps: true })

export default mongoose.models.SiteText || mongoose.model('SiteText', SiteTextSchema)
