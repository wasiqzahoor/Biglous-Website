import { connectToDB } from "@/lib/db";
import User from "@/models/User";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { token, newPassword } = await req.json();
    await connectToDB();

    // 1. User dhoondo jiska token match kare aur expire na hua ho
    const user = await User.findOne({
      resetToken: token,
      resetTokenExpiry: { $gt: Date.now() },
    });

    if (!user) {
      return NextResponse.json({ message: "Invalid or expired token" }, { status: 400 });
    }

    // 2. Password update karo aur token remove kar do
    user.password = newPassword; // Hashing zaroori hai agar tum hash use kar rahe ho
    user.resetToken = null;
    user.resetTokenExpiry = null;
    await user.save();

    return NextResponse.json({ message: "Password reset successful!" });
  } catch (error) {
    return NextResponse.json({ message: "Error resetting password" }, { status: 500 });
  }
}