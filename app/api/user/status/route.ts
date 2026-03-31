import { connectToDB } from "@/lib/db";
import User from "@/models/User";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const username = searchParams.get("username");
    if (!username) return NextResponse.json({ message: "Username required" }, { status: 400 });

    await connectToDB();
    const user = await User.findOne({ username });
    if (!user) return NextResponse.json({ message: "User not found" }, { status: 404 });

    // --- EXPIRY CHECK LOGIC ---
    const now = new Date();
    if (user.expiryDate && now > user.expiryDate) {
        // License expire ho chuka hai!
        await User.findOneAndUpdate(
            { username },
            { tier: "Basic", assignedKey: "" } // User ko wapis basic par le aao
        );
        
        return NextResponse.json({ 
            tier: "Basic", 
            assignedKey: "",
            message: "License Expired. Please renew payment." 
        });
    }
    // ---------------------------

    return NextResponse.json({ 
      tier: user.tier, 
      assignedKey: user.assignedKey,
      expiryDate: user.expiryDate
    });
  } catch (error) {
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}