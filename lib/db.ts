import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI;

export const connectToDB = async () => {
  if (mongoose.connection.readyState >= 1) return;

  // Debugging ke liye: Ye terminal mein print hoga
  console.log("Attempting to connect with URI:", MONGODB_URI ? "URI FOUND (HIDDEN)" : "URI NOT FOUND (EMPTY!)");

  if (!MONGODB_URI) {
    throw new Error("MONGODB_URI is missing in .env.local");
  }

  try {
    await mongoose.connect(MONGODB_URI, {
      dbName: "Biglou_Optimizers",
    });
    console.log("✅ Successfully connected to Biglou_Optimizers");
  } catch (error) {
    console.error("❌ MongoDB Connection Error:", error);
    throw error;
  }
};