import mongoose, { Schema, model, models } from 'mongoose';

const TicketSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  hwid: { type: String, default: "Not Provided" }, // HWID optional hai
  message: { type: String, required: true },
  status: { type: String, default: "Open" } // Future Admin Panel ke liye (Open / Resolved)
}, { 
  collection: 'Tickets', // Database mein is naam se folder banega
  timestamps: true // Ye automatically createdAt aur updatedAt ki date add kar dega
});

const Ticket = models.Ticket || model("Ticket", TicketSchema);
export default Ticket;