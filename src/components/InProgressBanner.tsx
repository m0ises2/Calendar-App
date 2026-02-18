"use client";

import { CalendarEvent } from "@/types/calendar";
import MeetingDetails from "./MeetingDetails";

interface InProgressBannerProps {
  meeting: CalendarEvent;
}

export default function InProgressBanner({ meeting }: InProgressBannerProps) {
  return (
    <div className="w-full max-w-2xl">
      <div className="mb-3 flex items-center gap-2">
        <span className="relative flex h-3 w-3">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
          <span className="relative inline-flex h-3 w-3 rounded-full bg-green-500" />
        </span>
        <span className="text-sm font-semibold uppercase tracking-wider text-green-600 dark:text-green-400">
          In Progress
        </span>
      </div>
      <MeetingDetails meeting={meeting} compact />
    </div>
  );
}
