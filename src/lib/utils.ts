import { CalendarEvent } from "@/types/calendar";

export function extractMeetingLink(event: CalendarEvent): string | null {
  if (event.hangoutLink) return event.hangoutLink;

  if (event.conferenceData?.entryPoints) {
    const videoEntry = event.conferenceData.entryPoints.find(
      (ep) => ep.entryPointType === "video"
    );
    if (videoEntry) return videoEntry.uri;
  }

  if (event.description) {
    const zoomMatch = event.description.match(
      /https:\/\/[\w.-]*zoom\.us\/j\/[\d?=&\w]+/
    );
    if (zoomMatch) return zoomMatch[0];
  }

  return null;
}

export function formatTime(date: Date): string {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export function formatTimeRange(start: string, end: string): string {
  return `${formatTime(new Date(start))} - ${formatTime(new Date(end))}`;
}
