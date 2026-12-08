import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { email?: string };
    const email = body.email?.trim().toLowerCase() ?? "";

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    console.info("[VISION INFOTECH NEWSLETTER]", {
      email,
      subscribedAt: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        ok: true,
        message: "You're subscribed! Welcome to Vision Infotech engineering briefings.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to process subscription request." },
      { status: 400 }
    );
  }
}
