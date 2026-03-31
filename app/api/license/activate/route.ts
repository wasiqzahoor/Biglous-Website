import { connectToDB } from "@/lib/db";
import License from "@/models/License";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { key, hwid, username } = await req.json();

    if (!key || !hwid) {
      return NextResponse.json({ success: false, message: "Key and HWID are required!" }, { status: 400 });
    }

    await connectToDB();

    // 1. Check karein ke key valid hai ya nahi
    const license = await License.findOne({ key });

    if (!license) {
      return NextResponse.json({ success: false, message: "Invalid License Key!" }, { status: 404 });
    }

    const now = new Date();

    // 2. Agar key pehle use ho chuki hai, to HWID match karein
    if (license.isUsed) {
      // Check for Expiry
      if (license.expiryDate && now > license.expiryDate) {
        return NextResponse.json({ success: false, message: "License has expired!" }, { status: 403 });
      }

      // Check for HWID Mismatch (Sharing protection)
      if (license.hwid !== hwid) {
        return NextResponse.json({ success: false, message: "Key already used on another PC!" }, { status: 403 });
      }

      return NextResponse.json({ success: true, message: "Access Granted!", expiry: license.expiryDate });
    }

    // 3. Agar key nayi hai (First Time Activation)
    // 30 din ki expiry set karein
    const expiry = new Date();
    expiry.setDate(expiry.getDate() + 30);

    license.isUsed = true;
    license.hwid = hwid;
    license.activatedBy = username || "Unknown";
    license.activatedAt = now;
    license.expiryDate = expiry;

    await license.save();

    console.log(`✅ Key ${key} activated for HWID: ${hwid}`);
    
    return NextResponse.json({ 
      success: true, 
      message: "License activated successfully for 30 days!", 
      expiry: expiry 
    });

  } catch (error: any) {
    console.error("❌ ACTIVATION ERROR:", error.message);
    return NextResponse.json({ success: false, message: "Internal Server Error" }, { status: 500 });
  }
}