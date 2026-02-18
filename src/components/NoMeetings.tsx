"use client";

export default function NoMeetings() {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <svg
        className="h-16 w-16 text-gray-300 dark:text-gray-600"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
      </svg>
      <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300">
        No upcoming meetings
      </h2>
      <p className="max-w-sm text-gray-500 dark:text-gray-400">
        You have no meetings scheduled in the next 24 hours. Enjoy your free
        time!
      </p>
    </div>
  );
}
