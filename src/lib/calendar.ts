import {
  CalendarEvent,
  CalendarEventsResponse,
  ProcessedMeetingData,
} from "@/types/calendar";

const CALENDAR_API_BASE = "https://www.googleapis.com/calendar/v3";

export async function fetchUpcomingEvents(
  accessToken: string
): Promise<CalendarEvent[]> {
  const now = new Date();
  const timeMin = now.toISOString();
  const timeMax = new Date(
    now.getTime() + 24 * 60 * 60 * 1000
  ).toISOString();

  const params = new URLSearchParams({
    calendarId: "primary",
    timeMin,
    timeMax,
    singleEvents: "true",
    orderBy: "startTime",
    maxResults: "10",
  });

  const response = await fetch(
    `${CALENDAR_API_BASE}/calendars/primary/events?${params}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  if (!response.ok) {
    const error = await response.json();
    throw new Error(
      `Google Calendar API error: ${error.error?.message || response.statusText}`
    );
  }

  const data: CalendarEventsResponse = await response.json();

  return data.items.filter(
    (event) => event.status !== "cancelled" && event.start?.dateTime
  );
}

export function processMeetings(
  events: CalendarEvent[]
): ProcessedMeetingData {
  const now = new Date();

  let currentMeeting: CalendarEvent | null = null;
  let nextMeeting: CalendarEvent | null = null;

  for (const event of events) {
    const start = new Date(event.start.dateTime!);
    const end = new Date(event.end.dateTime!);

    if (start <= now && end > now) {
      if (!currentMeeting) {
        currentMeeting = event;
      }
    } else if (start > now) {
      if (!nextMeeting) {
        nextMeeting = event;
        break;
      }
    }
  }

  return { currentMeeting, nextMeeting };
}
