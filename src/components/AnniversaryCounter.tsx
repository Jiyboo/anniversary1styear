
import React, { useState, useEffect } from 'react';
import { Heart, Sparkles, Clock } from 'lucide-react';

interface AnniversaryCounterProps {
  recipientName: string;
  daysTogether?: number;
  anniversaryDate?: string;
  variant?: 'cover' | 'badge' | 'timeline';
}

// Tanggal awal hubungan: 31 Desember 2025, 00:00 WIB
const DEFAULT_START_DATE = '2025-12-31T00:00:00+07:00';

interface ElapsedTime {
  months: number;
  days: number;
  weeks: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const getJakartaDate = (timestamp: number) => {
  return new Date(timestamp + 7 * 60 * 60 * 1000);
};

const getElapsedTime = (startDate: number): ElapsedTime => {
  const now = Date.now();
  const difference = Math.max(0, now - startDate);

  const start = getJakartaDate(startDate);
  const current = getJakartaDate(now);

  let months =
    (current.getUTCFullYear() - start.getUTCFullYear()) * 12 +
    current.getUTCMonth() - start.getUTCMonth();

  const startDay = start.getUTCDate();

  const anchorMonth = start.getUTCMonth() + months;
  const anchorYear =
    start.getUTCFullYear() + Math.floor(anchorMonth / 12);

  const normalizedMonth = ((anchorMonth % 12) + 12) % 12;

  const lastDay = new Date(
    Date.UTC(anchorYear, normalizedMonth + 1, 0)
  ).getUTCDate();

  const anchorDay = Math.min(startDay, lastDay);

  const anchor = Date.UTC(
    anchorYear,
    normalizedMonth,
    anchorDay,
    start.getUTCHours(),
    start.getUTCMinutes(),
    start.getUTCSeconds()
  ) - 7 * 60 * 60 * 1000;

  if (now < anchor) {
    months--;
  }

  const nextMonth = months + 1;
  const nextMonthIndex = start.getUTCMonth() + nextMonth;
  const nextYear =
    start.getUTCFullYear() + Math.floor(nextMonthIndex / 12);
  const normalizedNextMonth = ((nextMonthIndex % 12) + 12) % 12;

  const nextLastDay = new Date(
    Date.UTC(nextYear, normalizedNextMonth + 1, 0)
  ).getUTCDate();

  const nextDay = Math.min(startDay, nextLastDay);

  const nextAnchor = Date.UTC(
    nextYear,
    normalizedNextMonth,
    nextDay,
    start.getUTCHours(),
    start.getUTCMinutes(),
    start.getUTCSeconds()
  ) - 7 * 60 * 60 * 1000;

  const monthAnchor = new Date(anchor);
  const elapsedAfterMonth = Math.max(0, now - anchor);

  const totalDays = Math.floor(difference / 86400000);

  return {
    months: Math.max(0, months),
    days: Math.floor(elapsedAfterMonth / 86400000),
    weeks: Math.floor(totalDays / 7),
    hours: Math.floor(difference / 3600000),
    minutes: Math.floor(difference / 60000),
    seconds: Math.floor(difference / 1000),
  };
};

export const AnniversaryCounter: React.FC<AnniversaryCounterProps> = ({
  recipientName,
  anniversaryDate = DEFAULT_START_DATE,
  variant = 'cover',
}) => {
  const startDate = new Date(
    /^\d{4}-\d{2}-\d{2}$/.test(anniversaryDate)
      ? `${anniversaryDate}T00:00:00+07:00`
      : anniversaryDate
  ).getTime();

  const [elapsed, setElapsed] = useState<ElapsedTime>(
    () => getElapsedTime(startDate)
  );

  useEffect(() => {
    const updateCounter = () => {
      setElapsed(getElapsedTime(startDate));
    };

    updateCounter();

    const timer = window.setInterval(updateCounter, 1000);

    return () => window.clearInterval(timer);
  }, [startDate]);

  const stats = [
    { label: 'Months', value: elapsed.months },
    { label: 'Days', value: elapsed.days },
    { label: 'Weeks', value: elapsed.weeks },
    { label: 'Hours', value: elapsed.hours },
    { label: 'Minutes', value: elapsed.minutes },
    { label: 'Seconds', value: elapsed.seconds },
  ];

  if (variant === 'badge' || variant === 'timeline') {
    return (
      <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-rose-500/10 via-pink-500/10 to-amber-500/10 border border-rose-300/60 shadow-xs backdrop-blur-xs">
        <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse" />

        <span className="font-serif-display font-bold text-xs sm:text-sm text-stone-800 tracking-wide">
          {elapsed.months} Months • {elapsed.days} Days Together
        </span>

        <Sparkles className="w-3 h-3 text-amber-500 fill-amber-400" />
      </div>
    );
  }

  return (
    <div className="mb-6 flex flex-col items-center w-full">

      {/* Anniversary Badge */}
      <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-amber-50 via-rose-50 to-pink-50 border border-amber-300/80 text-rose-800 shadow-xs mb-4 animate-pulse-glow">

        <Sparkles className="w-4 h-4 text-amber-500 fill-amber-400" />

        <span className="text-xs sm:text-sm font-bold tracking-tight">
          🥂 Every Moment With You Is Special
        </span>

        <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
      </div>

      {/* Live Counter */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-3 w-full max-w-2xl mx-auto">

        {stats.map((item) => (
          <div
            key={item.label}
            className="flex flex-col items-center justify-center bg-white/95 border border-rose-200/90 rounded-2xl px-2 py-3 shadow-xs backdrop-blur-xs min-w-0"
          >
            <span
              className="font-serif-display text-xl sm:text-2xl font-bold text-rose-600 leading-none tabular-nums"
            >
              {item.value.toLocaleString('en-US')}
            </span>

            <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-stone-500 mt-2">
              {item.label}
            </span>
          </div>
        ))}

      </div>

      {/* Footer Message */}
      <p className="text-[11px] text-stone-400 font-medium mt-3 flex items-center gap-1 text-center">
        <Clock className="w-3 h-3 text-rose-400" />

        Every second cherished with {recipientName} ❤️
      </p>

    </div>
  );
};

// Backward compatibility
export const CountdownTimer = AnniversaryCounter;
