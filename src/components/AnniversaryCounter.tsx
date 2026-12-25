
import React, { useState, useEffect } from 'react';
import { Heart, Sparkles, Clock } from 'lucide-react';

interface AnniversaryCounterProps {
  recipientName: string;
  daysTogether?: number;
  anniversaryDate?: string;
  variant?: 'cover' | 'badge' | 'timeline';
}

interface ElapsedTime {
  months: number;
  days: number;
  weeks: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const DEFAULT_START_DATE = '2025-12-31T00:00:00+07:00';
const WIB_OFFSET = 7 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

const toWIBDate = (timestamp: number) => {
  return new Date(timestamp + WIB_OFFSET);
};

const createWIBTimestamp = (
  year: number,
  month: number,
  day: number,
  hour: number,
  minute: number,
  second: number,
  millisecond: number
) => {
  return Date.UTC(
    year, month, day, hour, minute, second, millisecond
  ) - WIB_OFFSET;
};

// Menambahkan bulan dengan mempertahankan tanggal kalender
const addCalendarMonths = (timestamp: number, amount: number) => {
  const date = toWIBDate(timestamp);

  const year = date.getUTCFullYear();
  const month = date.getUTCMonth() + amount;
  const targetYear = year + Math.floor(month / 12);
  const targetMonth = ((month % 12) + 12) % 12;

  const lastDay = new Date(
    Date.UTC(targetYear, targetMonth + 1, 0)
  ).getUTCDate();

  return createWIBTimestamp(
    targetYear,
    targetMonth,
    Math.min(date.getUTCDate(), lastDay),
    date.getUTCHours(),
    date.getUTCMinutes(),
    date.getUTCSeconds(),
    date.getUTCMilliseconds()
  );
};

const getElapsedTime = (startDate: number): ElapsedTime => {
  const now = Date.now();
  const difference = Math.max(0, now - startDate);

  const start = toWIBDate(startDate);
  const current = toWIBDate(now);

  let months =
    (current.getUTCFullYear() - start.getUTCFullYear()) * 12 +
    current.getUTCMonth() - start.getUTCMonth();

  let monthAnchor = addCalendarMonths(startDate, months);

  if (monthAnchor > now) {
    months--;
    monthAnchor = addCalendarMonths(startDate, months);
  }

  const remainingDays = Math.floor(
    (now - monthAnchor) / DAY_MS
  );

  return {
    months: Math.max(0, months),
    days: Math.max(0, remainingDays),
    weeks: Math.floor(difference / (7 * DAY_MS)),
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
  const dateString = /^\d{4}-\d{2}-\d{2}$/.test(anniversaryDate)
    ? `${anniversaryDate}T00:00:00+07:00`
    : anniversaryDate;

  const startDate = new Date(dateString).getTime();

  const [elapsed, setElapsed] = useState<ElapsedTime>(
    () => getElapsedTime(startDate)
  );

  useEffect(() => {
    const update = () => {
      setElapsed(getElapsedTime(startDate));
    };

    update();

    const timer = window.setInterval(update, 1000);

    return () => window.clearInterval(timer);
  }, [startDate]);

  const stats = [
    { label: 'Bulan', value: elapsed.months, icon: '🌷' },
    { label: 'Hari', value: elapsed.days, icon: '☀️' },
    { label: 'Minggu', value: elapsed.weeks, icon: '💕' },
    { label: 'Jam', value: elapsed.hours, icon: '⏰' },
    { label: 'Menit', value: elapsed.minutes, icon: '✨' },
    { label: 'Detik', value: elapsed.seconds, icon: '❤️' },
  ];

  const formatNumber = (value: number) =>
    value.toLocaleString('id-ID');

  if (variant === 'badge' || variant === 'timeline') {
    return (
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-rose-50 via-pink-50 to-amber-50 border border-rose-200 shadow-sm">
        <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse" />
        <span className="font-serif-display font-bold text-xs sm:text-sm text-rose-800">
          {elapsed.months} Bulan • {elapsed.days} Hari Bersama
        </span>
        <Sparkles className="w-3 h-3 text-amber-500" />
      </div>
    );
  }

  return (
    <section className="w-full max-w-3xl mx-auto px-4 mb-8">

      {/* Heading */}
      <div className="flex flex-col items-center mb-6">

        <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/80 border border-rose-200 shadow-[0_4px_20px_rgba(244,63,94,0.10)] mb-3">

          <Sparkles className="w-4 h-4 text-amber-500 fill-amber-400" />

          <span className="text-xs sm:text-sm font-bold text-rose-700 tracking-wide">
            Every Moment With You Is Special
          </span>

          <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />

        </div>

        <p className="text-sm text-stone-500 text-center">
          Setiap detik adalah cerita indah kita berdua.
        </p>

      </div>

      {/* Counter Cards: 3 columns x 2 rows */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full">

        {stats.map((item, index) => (
          <div
            key={item.label}
            className="group relative overflow-hidden flex flex-col items-center justify-center min-w-0 min-h-[105px] sm:min-h-[135px] rounded-2xl sm:rounded-3xl bg-white/90 backdrop-blur-md border border-rose-100 shadow-[0_5px_20px_rgba(244,63,94,0.07)] hover:shadow-[0_8px_28px_rgba(244,63,94,0.14)] hover:-translate-y-1 transition-all duration-300 px-1 py-4 sm:py-5"
          >

            {/* Decorative background */}
            <div className="absolute -top-7 -right-7 w-16 h-16 rounded-full bg-rose-100/50 blur-xl pointer-events-none" />

            {/* Icon */}
            <span className="relative text-lg sm:text-xl mb-2">
              {item.icon}
            </span>

            {/* Number */}
            <div
              className={`relative font-serif-display font-bold text-rose-600 leading-none tabular-nums tracking-tight whitespace-nowrap ${
                index >= 3
                  ? 'text-lg sm:text-2xl md:text-3xl'
                  : 'text-2xl sm:text-3xl md:text-4xl'
              }`}
            >
              {formatNumber(item.value)}
            </div>

            {/* Label */}
            <span className="relative text-[10px] sm:text-xs font-bold uppercase tracking-[0.12em] text-stone-400 mt-2">
              {item.label}
            </span>

          </div>
        ))}

      </div>

      {/* Footer */}
      <div className="flex flex-col items-center mt-5 gap-2">

        <div className="flex items-center gap-2 text-stone-400">

          <Clock className="w-3.5 h-3.5 text-rose-400" />

          <span className="text-xs font-medium">
            Every second cherished with {recipientName}
          </span>

          <Heart className="w-3 h-3 text-rose-400 fill-rose-400" />

        </div>

        <p className="text-[10px] text-rose-300 tracking-[0.2em] uppercase font-semibold">
          Forever & Always
        </p>

      </div>

    </section>
  );
};

export const CountdownTimer = AnniversaryCounter;

import React, { useState, useEffect } from 'react';
import { Heart, Sparkles, Clock } from 'lucide-react';

interface AnniversaryCounterProps {
  recipientName: string;
  daysTogether?: number;
  anniversaryDate?: string;
  variant?: 'cover' | 'badge' | 'timeline';
}

interface ElapsedTime {
  months: number;
  days: number;
  weeks: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const DEFAULT_START_DATE = '2025-12-31T00:00:00+07:00';
const WIB_OFFSET = 7 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

const toWIBDate = (timestamp: number) => {
  return new Date(timestamp + WIB_OFFSET);
};

const createWIBTimestamp = (
  year: number,
  month: number,
  day: number,
  hour: number,
  minute: number,
  second: number,
  millisecond: number
) => {
  return Date.UTC(
    year, month, day, hour, minute, second, millisecond
  ) - WIB_OFFSET;
};

// Menambahkan bulan dengan mempertahankan tanggal kalender
const addCalendarMonths = (timestamp: number, amount: number) => {
  const date = toWIBDate(timestamp);

  const year = date.getUTCFullYear();
  const month = date.getUTCMonth() + amount;
  const targetYear = year + Math.floor(month / 12);
  const targetMonth = ((month % 12) + 12) % 12;

  const lastDay = new Date(
    Date.UTC(targetYear, targetMonth + 1, 0)
  ).getUTCDate();

  return createWIBTimestamp(
    targetYear,
    targetMonth,
    Math.min(date.getUTCDate(), lastDay),
    date.getUTCHours(),
    date.getUTCMinutes(),
    date.getUTCSeconds(),
    date.getUTCMilliseconds()
  );
};

const getElapsedTime = (startDate: number): ElapsedTime => {
  const now = Date.now();
  const difference = Math.max(0, now - startDate);

  const start = toWIBDate(startDate);
  const current = toWIBDate(now);

  let months =
    (current.getUTCFullYear() - start.getUTCFullYear()) * 12 +
    current.getUTCMonth() - start.getUTCMonth();

  let monthAnchor = addCalendarMonths(startDate, months);

  if (monthAnchor > now) {
    months--;
    monthAnchor = addCalendarMonths(startDate, months);
  }

  const remainingDays = Math.floor(
    (now - monthAnchor) / DAY_MS
  );

  return {
    months: Math.max(0, months),
    days: Math.max(0, remainingDays),
    weeks: Math.floor(difference / (7 * DAY_MS)),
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
  const dateString = /^\d{4}-\d{2}-\d{2}$/.test(anniversaryDate)
    ? `${anniversaryDate}T00:00:00+07:00`
    : anniversaryDate;

  const startDate = new Date(dateString).getTime();

  const [elapsed, setElapsed] = useState<ElapsedTime>(
    () => getElapsedTime(startDate)
  );

  useEffect(() => {
    const update = () => {
      setElapsed(getElapsedTime(startDate));
    };

    update();

    const timer = window.setInterval(update, 1000);

    return () => window.clearInterval(timer);
  }, [startDate]);

  const stats = [
    { label: 'Bulan', value: elapsed.months, icon: '🌷' },
    { label: 'Hari', value: elapsed.days, icon: '☀️' },
    { label: 'Minggu', value: elapsed.weeks, icon: '💕' },
    { label: 'Jam', value: elapsed.hours, icon: '⏰' },
    { label: 'Menit', value: elapsed.minutes, icon: '✨' },
    { label: 'Detik', value: elapsed.seconds, icon: '❤️' },
  ];

  const formatNumber = (value: number) =>
    value.toLocaleString('id-ID');

  if (variant === 'badge' || variant === 'timeline') {
    return (
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-rose-50 via-pink-50 to-amber-50 border border-rose-200 shadow-sm">
        <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse" />
        <span className="font-serif-display font-bold text-xs sm:text-sm text-rose-800">
          {elapsed.months} Bulan • {elapsed.days} Hari Bersama
        </span>
        <Sparkles className="w-3 h-3 text-amber-500" />
      </div>
    );
  }

  return (
    <section className="w-full max-w-3xl mx-auto px-4 mb-8">

      {/* Heading */}
      <div className="flex flex-col items-center mb-6">

        <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/80 border border-rose-200 shadow-[0_4px_20px_rgba(244,63,94,0.10)] mb-3">

          <Sparkles className="w-4 h-4 text-amber-500 fill-amber-400" />

          <span className="text-xs sm:text-sm font-bold text-rose-700 tracking-wide">
            Every Moment With You Is Special
          </span>

          <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />

        </div>

        <p className="text-sm text-stone-500 text-center">
          Setiap detik adalah cerita indah kita berdua.
        </p>

      </div>

      {/* Counter Cards: 3 columns x 2 rows */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full">

        {stats.map((item, index) => (
          <div
            key={item.label}
            className="group relative overflow-hidden flex flex-col items-center justify-center min-w-0 min-h-[105px] sm:min-h-[135px] rounded-2xl sm:rounded-3xl bg-white/90 backdrop-blur-md border border-rose-100 shadow-[0_5px_20px_rgba(244,63,94,0.07)] hover:shadow-[0_8px_28px_rgba(244,63,94,0.14)] hover:-translate-y-1 transition-all duration-300 px-1 py-4 sm:py-5"
          >

            {/* Decorative background */}
            <div className="absolute -top-7 -right-7 w-16 h-16 rounded-full bg-rose-100/50 blur-xl pointer-events-none" />

            {/* Icon */}
            <span className="relative text-lg sm:text-xl mb-2">
              {item.icon}
            </span>

            {/* Number */}
            <div
              className={`relative font-serif-display font-bold text-rose-600 leading-none tabular-nums tracking-tight whitespace-nowrap ${
                index >= 3
                  ? 'text-lg sm:text-2xl md:text-3xl'
                  : 'text-2xl sm:text-3xl md:text-4xl'
              }`}
            >
              {formatNumber(item.value)}
            </div>

            {/* Label */}
            <span className="relative text-[10px] sm:text-xs font-bold uppercase tracking-[0.12em] text-stone-400 mt-2">
              {item.label}
            </span>

          </div>
        ))}

      </div>

      {/* Footer */}
      <div className="flex flex-col items-center mt-5 gap-2">

        <div className="flex items-center gap-2 text-stone-400">

          <Clock className="w-3.5 h-3.5 text-rose-400" />

          <span className="text-xs font-medium">
            Every second cherished with {recipientName}
          </span>

          <Heart className="w-3 h-3 text-rose-400 fill-rose-400" />

        </div>

        <p className="text-[10px] text-rose-300 tracking-[0.2em] uppercase font-semibold">
          Forever & Always
        </p>

      </div>

    </section>
  );
};

export const CountdownTimer = AnniversaryCounter;
