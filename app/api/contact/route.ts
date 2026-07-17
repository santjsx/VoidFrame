import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    // Server-side validation
    if (!name || typeof name !== "string" || name.trim().length === 0) {
      return NextResponse.json(
        { error: "Name field is required and must be a valid string." },
        { status: 400 }
      );
    }

    if (!email || typeof email !== "string" || !email.includes("@")) {
      return NextResponse.json(
        { error: "A valid email address is required." },
        { status: 400 }
      );
    }

    if (!message || typeof message !== "string" || message.trim().length < 10) {
      return NextResponse.json(
        { error: "Project details must be at least 10 characters long." },
        { status: 400 }
      );
    }

    // In a real production deployment, this would use Resend / Postmark or database storage:
    // e.g., await resend.emails.send({ ... })
    console.log("Contact Form Submission Received:", { name, email, message });

    // Simulate database write / network send delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    return NextResponse.json({ success: true, message: "Submission validated." });
  } catch (error: any) {
    console.error("Contact API Error:", error);
    return NextResponse.json(
      { error: "Failed to process form payload." },
      { status: 500 }
    );
  }
}
