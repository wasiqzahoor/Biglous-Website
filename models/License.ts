import mongoose, { Schema, model, models } from 'mongoose';

const LicenseSchema = new Schema({
  key:         { type: String, required: true, unique: true },
  isUsed:      { type: Boolean, default: false },
  activatedBy: { type: String, default: "" }, // Username ya User ID
  hwid:        { type: String, default: "" },
  activatedAt: { type: Date, default: null }, // Kab activate hui
  expiryDate:  { type: Date, default: null }
}, { collection: 'Licenses' }); 

const License = models.License || model("License", LicenseSchema);
export default License;