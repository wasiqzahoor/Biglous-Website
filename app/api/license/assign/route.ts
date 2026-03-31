import { connectToDB } from "@/lib/db";
import User from "@/models/User";
import License from "@/models/License";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { username } = await req.json();
    await connectToDB();

    // 1. Ek aisi license key dhoondo jo use nahi hui
    const availableKey = await License.findOne({ isUsed: false });

    if (!availableKey) {
      return NextResponse.json({ message: "No license keys available!" }, { status: 404 });
    }

    // 2. User ka tier update karo
    await User.findOneAndUpdate({ username }, { tier: "Free" });

    // 3. License key ko 'Used' mark karo
    availableKey.isUsed = false;
    availableKey.activatedBy = username;
    await availableKey.save();

    return NextResponse.json({ 
      message: "Purchase successful!", 
      licenseKey: availableKey.key 
    });

  } catch (error) {
    return NextResponse.json({ message: "Error assigning license" }, { status: 500 });
  }
}