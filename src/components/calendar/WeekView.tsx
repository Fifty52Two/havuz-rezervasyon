"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import SessionCard from "./SessionCard";
import { dateLong, dayOfMonth, dayShort, monthName, weekDays, weekRangeLabel } from "@/lib/time";
import type { MonthCredit, SessionView } from "@/types";

export default function WeekView({
  weekStart,
  prevWeek,
  nextWeek,
  sessions,
  months,
  today,
  minCancelHours,
  dailyLimit,
}: {
  weekStart: string;
  prevWeek: string | null;
  nextWeek: string | null;
  sessions: SessionView[];
  months: MonthCredit[];
  today: string;
  minCancelHours: number;
  dailyLimit: number;
}) {
  const router = useRouter();
  const days = weekDays(weekStart);
  const [selected, setSelected] = useState(days.includes(today) ? today : days[0]);

  // Doluluk başkalarının işlemleriyle değişir; sayfa açıkken 30 sn'de bir tazele.
  useEffect(() => {
    const id = setInterval(() => {
      if (document.visibilityState === "visible") router.refresh();
    }, 30_000);
    return () => clearInterval(id);
  }, [router]);

  const byDay = useMemo(() => {
    const map = new Map<string, SessionView[]>();
    for (const s of sessions) map.set(s.date, [...(map.get(s.date) ?? []), s]);
    return map;
  }, [sessions]);

  const daySessions = byDay.get(selected) ?? [];

  // Veritabanındaki kuralların arayüzdeki karşılığı: üyelik, kalan hak, günlük limit.
  // Sunucu yine her şeyi kontrol eder; burada sadece işe yaramayacak butonları baştan göstermiyoruz.
  const month = `${selected.slice(0, 7)}-01`;
  const membership = months.find((m) => m.month === month) ?? null;
  const left = membership ? Math.max(membership.credits - membership.used, 0) : 0;
  const mineToday = daySessions.filter((s) => s.myLane !== null).length;
  const limited = dailyLimit > 0 && mineToday >= dailyLimit;
  const pastDay = selected < today;

  let note: string | null = null;
  if (!pastDay) {
    if (!membership) note = "Bu ay için üyeliğin yok. Seansları görebilirsin; rezervasyon için yönetimin üyeliğini başlatması gerekiyor.";
    else if (limited) note = `Bu gün için yerin var. Günde ${dailyLimit} rezervasyon yapılabiliyor.`;
    else if (left === 0) note = "Bu ayki hakların bitti.";
  }
  const canBook = !pastDay && membership !== null && !limited && left > 0;

  return (
    <section aria-labelledby="day-title">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <h1 id="day-title" className="text-[clamp(2rem,4vw,2.875rem)] font-bold leading-none tracking-tight">
          {dateLong(selected)}
        </h1>
        {membership && (
          <p className="md:text-right">
            <span className="block text-sm text-mist">{monthName(month)} hakkın</span>
            <span className="text-[1.875rem] font-bold leading-none tabular-nums">
              {left}
              <span className="font-medium text-mist">/{membership.credits}</span>
            </span>
          </p>
        )}
      </div>

      <div className="mt-5 flex border-b-2 border-line">
        <WeekLink to={prevWeek} label="Önceki hafta" symbol="‹" />
        <div className="grid flex-1 grid-cols-7" role="group" aria-label={`Günler, ${weekRangeLabel(weekStart)}`}>
          {days.map((d) => {
            const isSelected = d === selected;
            const hasMine = (byDay.get(d) ?? []).some((s) => s.myLane !== null);
            return (
              <button
                key={d}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelected(d)}
                className={`relative -mb-0.5 rounded-t-ctl border-b-4 pb-2.5 pt-2 hover:bg-foam-dim ${
                  isSelected ? "border-lane" : "border-transparent"
                } ${d < today ? "opacity-45" : ""}`}
              >
                <span className="block text-xs text-mist md:text-sm">{d === today ? "Bugün" : dayShort(d)}</span>
                <span
                  className={`block text-[1.3rem] leading-tight tabular-nums md:text-[1.625rem] ${
                    isSelected ? "font-bold text-lane" : "font-semibold"
                  }`}
                >
                  {dayOfMonth(d)}
                </span>
                {hasMine && (
                  <span
                    className="absolute left-[calc(50%+11px)] top-1.5 h-[7px] w-[7px] rounded-full bg-sun md:left-[calc(50%+18px)] md:top-2 md:h-[9px] md:w-[9px]"
                    aria-label="Rezervasyonun var"
                  />
                )}
              </button>
            );
          })}
        </div>
        <WeekLink to={nextWeek} label="Sonraki hafta" symbol="›" />
      </div>

      {note && <p className="mt-3.5 rounded-ctl bg-sun-soft px-3 py-2 text-[0.9375rem]">{note}</p>}

      {daySessions.length === 0 ? (
        <p className="py-10 text-center text-mist">Bu gün seans yok.</p>
      ) : (
        <div className="divide-y divide-line">
          {daySessions.map((s) => (
            <SessionCard key={s.id} session={s} today={today} minCancelHours={minCancelHours} canBook={canBook} />
          ))}
        </div>
      )}
    </section>
  );
}

function WeekLink({ to, label, symbol }: { to: string | null; label: string; symbol: string }) {
  const cls = "-mb-0.5 grid w-7 place-items-center rounded-t-ctl text-2xl md:w-9";
  if (!to) return <span className={`${cls} text-line`} aria-hidden="true">{symbol}</span>;
  return (
    <Link href={`/?hafta=${to}`} aria-label={label} className={`${cls} text-mist hover:bg-foam-dim hover:text-deep`}>
      {symbol}
    </Link>
  );
}
