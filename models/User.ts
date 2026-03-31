import mongoose, { Schema, model, models } from 'mongoose';

const UserSchema = new Schema({
  username: { type: String, required: true },
   email:    { type: String, required: true },
  password: { type: String, required: true }, // Ideally hashed
  userId:   { type: String, unique: true },   // e.g., "#1001"
  tier:     { type: String, default: "Basic" }, // "Free", "Apex", etc.
  resetToken: { type: String, default: null },
  resetTokenExpiry: { type: Date, default: null },
  assignedKey: { type: String, default: "" },
  expiryDate:  { type: Date, default: null },
}, { collection: 'User' });

const User = models.User || model("User", UserSchema);
export default User;
//C:\stripe\stripe.exe listen --forward-to localhost:3000/api/stripe/webhook