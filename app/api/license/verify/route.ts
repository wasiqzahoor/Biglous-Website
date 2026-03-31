import { connectToDB } from "@/lib/db";
import License from "@/models/License";
import User from "@/models/User"; // User model import karein
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { key, hwid } = body;

    // 1. Basic Validation
    if (!key || !hwid) {
      return NextResponse.json({ message: "Key and HWID are required" }, { status: 400 });
    }

    await connectToDB();

    // 2. License dhoondo
    const license = await License.findOne({ key });

    if (!license) {
      return NextResponse.json({ message: "Invalid License Key" }, { status: 404 });
    }

    const now = new Date();

    // 3. EXPIRY CHECK (Sabse pehle check karein)
    // Next.js Webhook ne purchase ke waqt hi expiryDate set kar di thi
    if (!license.expiryDate) {
      return NextResponse.json({ message: "License record error: No expiry date found." }, { status: 500 });
    }

    if (now > license.expiryDate) {
      // Agar expire ho gaya hai, toh User ka tier bhi wapis Basic kar dein (Safeguard)
      await User.findOneAndUpdate({ assignedKey: key }, { tier: "Basic", assignedKey: "" });
      return NextResponse.json({ message: "License has expired! Please renew subscription." }, { status: 403 });
    }

    // 4. ACTIVATION & HWID BINDING
    if (!license.isUsed) {
      // Pehli baar EXE mein use ho raha hai
      license.isUsed = true;
      license.hwid = hwid; // HWID lock kar do
      license.activatedAt = now;
      await license.save();

      // User ka tier bhi "Apex" kar dein (agar pehle nahi hua)
      await User.findOneAndUpdate(
        { username: license.activatedBy }, 
        { tier: "Apex", assignedKey: key, expiryDate: license.expiryDate }
      );

      return NextResponse.json({ 
        success: true, 
        message: "Activation Successful! Tied to this PC.",
        expiresAt: license.expiryDate 
      });
    } 
    
    // 5. HWID VERIFICATION (Sharing protection)
    if (license.hwid !== hwid) {
      return NextResponse.json({ 
        message: "This key is already tied to another computer! Access denied." 
      }, { status: 403 });
    }

    // 6. SUCCESS (Agar key active hai aur PC bhi wahi hai)
    return NextResponse.json({ 
      success: true, 
      message: "Authorized!", 
      expiresAt: license.expiryDate 
    });

  } catch (error: any) {
    console.error("❌ Verify Route Error:", error.message);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}