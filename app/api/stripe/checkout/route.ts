import { connectToDB } from "@/lib/db";
import User from "@/models/User";
import { NextResponse } from "next/server";
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

export async function POST(req: Request) {
  try {
    const { username } = await req.json();
    await connectToDB();

    const user = await User.findOne({ username });
    if (!user) return NextResponse.json({ message: "User not found" }, { status: 404 });

    // Checkout Session Create karein
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price: process.env.STRIPE_PRICE_ID,
          quantity: 1,
        },
      ],
      mode: "subscription", // Ya "payment" agar one-time hai
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/pricing?status=success`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/pricing`,
      metadata: { username: user.username }, // Ye zaroori hai license assign karne ke liye
    });

    return NextResponse.json({ url: session.url });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}