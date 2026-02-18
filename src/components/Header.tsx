"use client";

import { useSession } from "next-auth/react";
import SignOutButton from "./SignOutButton";
import ThemeToggle from "./ThemeToggle";

interface HeaderProps {
  theme: "dark" | "light";
  toggleTheme: () => void;
  onRefresh: () => void;
}

export default function Header({ theme, toggleTheme, onRefresh }: HeaderProps) {
  const { data: session } = useSession();

  return (
    <header className="flex items-center justify-between px-6 py-4">
      <h1 className="text-lg font-semibold tracking-tight text-gray-900 dark:text-gray-100">
        Calendar Countdown
      </h1>
      <div className="flex items-center gap-2">
        <button
          onClick={onRefresh}
          className="rounded-lg p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-800 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-200"
          aria-label="Refresh"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
        </button>
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        {session?.user && (
          <span className="hidden text-sm text-gray-500 dark:text-gray-400 sm:inline">
            {session.user.name}
          </span>
        )}
        <SignOutButton />
      </div>
    </header>
  );
}
