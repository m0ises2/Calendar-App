"use client";

import { CalendarEvent } from "@/types/calendar";
import { extractMeetingLink, formatTimeRange } from "@/lib/utils";

interface MeetingDetailsProps {
  meeting: CalendarEvent;
  compact?: boolean;
}

export default function MeetingDetails({
  meeting,
  compact = false,
}: MeetingDetailsProps) {
  const meetingLink = extractMeetingLink(meeting);
  const timeRange =
    meeting.start.dateTime && meeting.end.dateTime
      ? formatTimeRange(meeting.start.dateTime, meeting.end.dateTime)
      : "";

  return (
    <div
      className={`w-full max-w-2xl rounded-2xl border border-gray-200 bg-white/50 p-6 backdrop-blur dark:border-gray-800 dark:bg-white/5 ${compact ? "p-4" : ""}`}
    >
      <h2
        className={`font-semibold text-gray-900 dark:text-gray-100 ${compact ? "text-lg" : "text-2xl"}`}
      >
        {meeting.summary || "Untitled meeting"}
      </h2>

      {timeRange && (
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          {timeRange}
        </p>
      )}

      {meeting.location && !compact && (
        <p className="mt-3 flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
          <svg
            className="h-4 w-4 shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          {meeting.location}
        </p>
      )}

      {meetingLink && (
        <a
          href={meetingLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
            />
          </svg>
          Join Meeting
        </a>
      )}

      {meeting.description && !compact && (
        <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-gray-600 dark:text-gray-400">
          {meeting.description.length > 300
            ? meeting.description.slice(0, 300) + "..."
            : meeting.description}
        </p>
      )}

      {meeting.attendees && meeting.attendees.length > 0 && !compact && (
        <div className="mt-4 border-t border-gray-100 pt-4 dark:border-gray-800">
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-gray-400 dark:text-gray-500">
            Attendees ({meeting.attendees.length})
          </p>
          <div className="flex flex-wrap gap-2">
            {meeting.attendees.map((attendee) => (
              <span
                key={attendee.email}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs ${
                  attendee.responseStatus === "accepted"
                    ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
                    : attendee.responseStatus === "declined"
                      ? "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300"
                      : attendee.responseStatus === "tentative"
                        ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300"
                        : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                }`}
              >
                {attendee.displayName || attendee.email}
                {attendee.self && (
                  <span className="text-[10px] opacity-60">(you)</span>
                )}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
