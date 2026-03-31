import { NextResponse } from "next/server";
import { connectToDB } from "@/lib/db";
import Ticket from "@/models/Ticket";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, hwid, message } = body;

    // 1. Validation: Check karein ke zaroori fields khali na hon
    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: "Missing required fields" }, 
        { status: 400 }
      );
    }

    // 2. Database se connect karein
    await connectToDB();

    // 3. Naya Ticket create karein
    const newTicket = new Ticket({
      name,
      email,
      hwid: hwid || "N/A", // Agar HWID khali ho to N/A likh de
      message,
    });

    // 4. Database mein save karein
    await newTicket.save();

    console.log(`✅ New Support Ticket saved from: ${email}`);

    // 5. Frontend ko success message bhej dein
    return NextResponse.json(
      { success: true, message: "Ticket Stored Successfully" }, 
      { status: 201 }
    );

  } catch (error: any) {
    console.error("❌ Support Form Error:", error.message);
    return NextResponse.json(
      { success: false, message: "Internal Server Error" }, 
      { status: 500 }
    );
  }
}