"use client";

import { useCountdown } from "@/hooks/useCountdown";

interface CountdownTimerProps {
  targetDate: string | null;
}

function Digit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="font-mono text-7xl font-bold tabular-nums tracking-tight text-gray-900 dark:text-gray-50 sm:text-8xl md:text-9xl">
        {String(value).padStart(2, "0")}
      </span>
      <span className="mt-2 text-sm font-medium uppercase tracking-widest text-gray-400 dark:text-gray-500">
        {label}
      </span>
    </div>
  );
}

function Separator() {
  return (
    <span className="font-mono text-5xl font-light text-gray-300 dark:text-gray-600 sm:text-6xl md:text-7xl">
      :
    </span>
  );
}

export default function CountdownTimer({ targetDate }: CountdownTimerProps) {
  const { hours, minutes, seconds, isExpired } = useCountdown(targetDate);

  if (!targetDate || isExpired) {
    return (
      <div className="flex items-center gap-2 sm:gap-4">
        <Digit value={0} label="hrs" />
        <Separator />
        <Digit value={0} label="min" />
        <Separator />
        <Digit value={0} label="sec" />
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 sm:gap-4">
      <Digit value={hours} label="hrs" />
      <Separator />
      <Digit value={minutes} label="min" />
      <Separator />
      <Digit value={seconds} label="sec" />
    </div>
  );
}
