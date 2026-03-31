import { connectToDB } from "@/lib/db";
import User from "@/models/User";
import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { generateLicenseKey } from "@/lib/utils";

export async function POST(req: Request) {
  try {
    const { username } = await req.json();
    await connectToDB();

    const db = mongoose.connection.db;
    const licensesCollection = db!.collection('Licenses');

    // 1. Nayi unique key generate karo
    const newKey = generateLicenseKey();

    // 2. Licenses collection mein record dalo (EXE ke liye)
    // Same fields: key, isUsed, activatedBy
    await licensesCollection.insertOne({
        key: newKey,
        isUsed: false, // Website se bani hai to user ke liye direct active hai
        activatedBy: username
    });

    // 3. User collection mein update karo (Website dashboard ke liye)
    // Same fields: tier, assignedKey
    const updatedUser = await User.findOneAndUpdate(
      { username },
      { 
        tier: "Basic", 
        assignedKey: newKey 
      },
      { new: true }
    );

    if (!updatedUser) {
      return NextResponse.json({ message: "User not found!" }, { status: 404 });
    }

    return NextResponse.json({ 
      success: true,
      message: "Premium Features Activated!",
      key: newKey 
    });

  } catch (error) {
    console.error("Critical Error during License Generation:", error);
    return NextResponse.json({ message: "Server error during activation" }, { status: 500 });
  }
}