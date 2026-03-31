import { connectToDB } from "@/lib/db";
import User from "@/models/User";
import { NextResponse } from "next/server";
import crypto from "crypto";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { email } = await req.json();
    await connectToDB();

    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json({ message: "No user found with this email" }, { status: 404 });
    }

    // 1. Generate Token
    const token = crypto.randomBytes(32).toString("hex");
    const expiry = new Date(Date.now() + 3600000); // 1 hour

    user.resetToken = token;
    user.resetTokenExpiry = expiry;
    await user.save();

    // 2. Setup Nodemailer
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const resetUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/reset-password/${token}`;

    // 3. Send Email
    await transporter.sendMail({
      from: '"BigLous Support" <' + process.env.EMAIL_USER + '>',
      to: email,
      subject: "Password Reset Request - BIGLOU",
      html: `
        <div style="background:#0a0a0a; color:white; padding:40px; font-family:sans-serif; text-align:center;">
          <h1 style="color:#ff2e2e;">BIGLOU'S OPTIMIZER</h1>
          <p>You requested a password reset. Click the button below to set a new password.</p>
          <a href="${resetUrl}" style="background:#ff2e2e; color:white; padding:15px 25px; text-decoration:none; font-weight:bold; border-radius:10px;">RESET PASSWORD</a>
          <p style="margin-top:30px; font-size:12px; color:#555;">If you didn't request this, please ignore this email.</p>
        </div>
      `,
    });

    return NextResponse.json({ message: "Email sent!" });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Error sending email" }, { status: 500 });
  }
}