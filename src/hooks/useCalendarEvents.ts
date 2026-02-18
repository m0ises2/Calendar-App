"use client";

import { useState, useEffect, useCallback } from "react";
import { useSession } from "next-auth/react";
import type { ProcessedMeetingData } from "@/types/calendar";

const POLL_INTERVAL = 2 * 60 * 1000;

export function useCalendarEvents() {
  const { status } = useSession();
  const [meetingData, setMeetingData] =
    useState<ProcessedMeetingData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchEvents = useCallback(async () => {
    if (status !== "authenticated") return;

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/calendar/events");

      if (response.status === 401) {
        setError("RefreshTokenError");
        return;
      }

      if (!response.ok) {
        throw new Error("Failed to fetch events");
      }

      const data: ProcessedMeetingData = await response.json();
      setMeetingData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setIsLoading(false);
    }
  }, [status]);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  useEffect(() => {
    if (status !== "authenticated") return;

    const interval = setInterval(fetchEvents, POLL_INTERVAL);
    return () => clearInterval(interval);
  }, [fetchEvents, status]);

  return { meetingData, isLoading, error, refetch: fetchEvents };
}
