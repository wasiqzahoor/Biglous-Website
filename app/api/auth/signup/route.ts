import { connectToDB } from "@/lib/db";
import User from "@/models/User";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { username, email, password } = await req.json();
    await connectToDB();

    // Check if user already exists
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return NextResponse.json({ message: "Username already taken" }, { status: 400 });
    }

    // ==========================================
    // 🔧 FIX: BETTER USER ID GENERATOR
    // ==========================================
    // Database se sab se latest user nikalen
    const lastUser = await User.findOne().sort({ _id: -1 });
    
    let newUserId = "#1001"; // Default agar database khali ho

    if (lastUser && lastUser.userId) {
      // "#1009" mein se "#" hata kar number (1009) nikalen aur +1 karein
      const lastIdNum = parseInt(lastUser.userId.replace("#", ""), 10);
      if (!isNaN(lastIdNum)) {
        newUserId = `#${lastIdNum + 1}`; // Result: "#1010"
      }
    }
    // ==========================================

    const newUser = new User({
      username,
      email,
      password,
      userId: newUserId,
      tier: "Basic" 
    });

    await newUser.save();
    console.log(`✅ User Created: ${username} | ID: ${newUserId}`);

    return NextResponse.json({ message: "Account created!", userId: newUserId }, { status: 201 });

  } catch (error: any) {
    console.error("❌ SIGNUP ERROR:", error.message);
    
    return NextResponse.json(
      { message: error.message || "Error creating user" }, 
      { status: 500 }
    );
  }
}