"use client";

import SignInButton from "./SignInButton";

export default function SignInPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900">
      <div className="flex flex-col items-center gap-3">
        <svg
          className="h-12 w-12 text-blue-600 dark:text-blue-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
          Calendar Countdown
        </h1>
        <p className="text-lg text-gray-500 dark:text-gray-400">
          Never miss your next meeting
        </p>
      </div>
      <SignInButton />
    </div>
  );
}
