import { auth } from "@/auth";
import { fetchUpcomingEvents, processMeetings } from "@/lib/calendar";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await auth();

  if (!session?.accessToken) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  if (session.error === "RefreshTokenError") {
    return NextResponse.json(
      { error: "RefreshTokenError" },
      { status: 401 }
    );
  }

  try {
    const events = await fetchUpcomingEvents(session.accessToken);
    const meetingData = processMeetings(events);
    return NextResponse.json(meetingData);
  } catch (error) {
    console.error("Failed to fetch calendar events:", error);
    return NextResponse.json(
      { error: "Failed to fetch calendar events" },
      { status: 500 }
    );
  }
}
