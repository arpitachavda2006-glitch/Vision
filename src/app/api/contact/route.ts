import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const subject = body.subject?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Please provide a valid full name." },
        { status: 400 }
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }
    if (phone.length < 7) {
      return NextResponse.json(
        { error: "Please provide a valid phone or WhatsApp number." },
        { status: 400 }
      );
    }
    if (subject.length < 3) {
      return NextResponse.json(
        { error: "Please provide a subject for your inquiry." },
        { status: 400 }
      );
    }
    if (message.length < 15) {
      return NextResponse.json(
        { error: "Please include at least 15 characters describing your project." },
        { status: 400 }
      );
    }

    const referenceId = `VIT-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    // Structured server-side inquiry log (ready for CRM / SMTP / webhook forwarding)
    console.info("[VISION INFOTECH CONTACT INQUIRY]", {
      referenceId,
      name,
      email,
      phone,
      subject,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        message: "Your inquiry has been received by Vision Infotech.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
