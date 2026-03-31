import { connectToDB } from "@/lib/db";
import User from "@/models/User";
import mongoose from "mongoose";
import { NextResponse } from "next/server";
import Stripe from "stripe";
import { generateLicenseKey } from "@/lib/utils";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { 
  apiVersion: "2025-01-27" as any 
});

export async function POST(req: Request) {
  const payload = await req.text();
  const signature = req.headers.get("stripe-signature")!;

  let event;

  // 1. Verify Webhook Signature
  try {
    event = stripe.webhooks.constructEvent(
      payload, 
      signature, 
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err: any) {
    console.error("⚠️ Webhook signature verification failed:", err.message);
    return NextResponse.json({ error: "Webhook signature failed" }, { status: 400 });
  }

  // 2. Handle the Event
  try {
    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;
      const username = session.metadata?.username;

      if (!username) {
        console.error("❌ No username found in session metadata");
        return NextResponse.json({ error: "No username in metadata" }, { status: 400 });
      }

      // --- LOGIC START ---
      try {
        await connectToDB();
        const db = mongoose.connection.db;
        const licensesCollection = db!.collection('Licenses');

        // Nayi unique key generate karo
        const newKey = generateLicenseKey();

        // 30 din ki expiry calculate karo
        const expiryDate = new Date();
        expiryDate.setDate(expiryDate.getDate() + 30); 

        console.log(`⏳ Processing license for ${username}. Expiry: ${expiryDate.toISOString()}`);

        // A. Licenses collection mein entry dalo (EXE ke liye)
        await licensesCollection.insertOne({
          key: newKey,
          isUsed: false,        // EXE mein login hote hi true kar dena
          activatedBy: username,
          createdAt: new Date(),
          expiryDate: expiryDate // 30 din baad ki date
        });

        // B. User document update karo (Website Dashboard ke liye)
        const updatedUser = await User.findOneAndUpdate(
          { username },
          { 
            tier: "Basic",    // Ab ye "Basic" nahi "Premium" hoga kyunki payment hui hai
            assignedKey: newKey,
            expiryDate: expiryDate 
          },
          { new: true }
        );

        if (!updatedUser) {
          throw new Error(`User ${username} not found in database while updating tier.`);
        }

        console.log(`✅ SUCCESS: User ${username} activated until ${expiryDate.toLocaleDateString()}`);

      } catch (dbError: any) {
        console.error("❌ DATABASE ERROR during webhook processing:", dbError.message);
        // Hum Stripe ko 500 bhejte hain taake wo event retry kare
        return NextResponse.json({ error: "Database processing failed" }, { status: 500 });
      }
      // --- LOGIC END ---
    }

    // Baaki events ko handle karne ki zaroorat nahi toh simple success bhej do
    return NextResponse.json({ received: true, event: event.type }, { status: 200 });

  } catch (overallError: any) {
    console.error("❌ CRITICAL WEBHOOK ERROR:", overallError.message);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}