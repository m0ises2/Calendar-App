"use client";

import { useEffect, useRef } from "react";
import { signIn } from "next-auth/react";
import { useCalendarEvents } from "@/hooks/useCalendarEvents";
import { useCountdown } from "@/hooks/useCountdown";
import { useTheme } from "@/hooks/useTheme";
import Header from "./Header";
import CountdownTimer from "./CountdownTimer";
import MeetingDetails from "./MeetingDetails";
import InProgressBanner from "./InProgressBanner";
import NoMeetings from "./NoMeetings";

export default function Dashboard() {
  const { meetingData, isLoading, error, refetch } = useCalendarEvents();
  const { theme, toggleTheme } = useTheme();

  const { currentMeeting, nextMeeting } = meetingData ?? {};
  const targetDate = nextMeeting?.start.dateTime ?? null;
  const { isExpired } = useCountdown(targetDate);
  const prevExpired = useRef(isExpired);

  useEffect(() => {
    if (isExpired && !prevExpired.current && nextMeeting) {
      refetch();
    }
    prevExpired.current = isExpired;
  }, [isExpired, nextMeeting, refetch]);

  if (error === "RefreshTokenError") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <p className="text-gray-600 dark:text-gray-400">
          Your session has expired. Please sign in again.
        </p>
        <button
          onClick={() => signIn("google")}
          className="rounded-lg bg-blue-600 px-6 py-2 font-medium text-white transition-colors hover:bg-blue-700"
        >
          Sign in again
        </button>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header theme={theme} toggleTheme={toggleTheme} onRefresh={refetch} />

      <main className="flex flex-1 flex-col items-center justify-center gap-8 px-4">
        {currentMeeting && <InProgressBanner meeting={currentMeeting} />}

        {nextMeeting ? (
          <>
            {currentMeeting && (
              <p className="text-sm font-medium uppercase tracking-wider text-gray-400 dark:text-gray-500">
                Up Next
              </p>
            )}
            <CountdownTimer targetDate={nextMeeting.start.dateTime!} />
            <MeetingDetails meeting={nextMeeting} />
          </>
        ) : (
          !isLoading && !currentMeeting && <NoMeetings />
        )}

        {isLoading && !meetingData && (
          <div className="animate-pulse text-lg text-gray-500 dark:text-gray-400">
            Loading your calendar...
          </div>
        )}
      </main>
    </div>
  );
}
