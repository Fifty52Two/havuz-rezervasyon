"use client";

import { useState, useTransition } from "react";
import { book, cancel } from "@/lib/actions/booking";
import { Button, Notice } from "@/components/ui";
import { dateLong, hoursUntil, sessionRange } from "@/lib/time";
import type { SessionView } from "@/types";

/** Bir seans: solda saat aralığı ve durum, sağda kulvarlar (doluluk çubuğu, "6/10", eylem). */
export default function SessionCard({
  session,
  today,
  minCancelHours,
  canBook,
}: {
  session: SessionView;
  today: string;
  minCancelHours: number;
  canBook: boolean;
}) {
  const [pending, startTransition] = useTransition();
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const started = hoursUntil(session.startsAt) <= 0;
  const notOpen = today < session.opensOn;
  const wholeClosed = session.lanes.every((l) => l.isClosed);
  const canCancel = !started && hoursUntil(session.startsAt) >= minCancelHours;
  const range = sessionRange(session.time);

  function run(action: () => Promise<{ ok: true; message?: string } | { ok: false; error: string }>) {
    setFeedback(null);
    startTransition(async () => {
      const r = await action();
      setFeedback(r.ok ? { ok: true, text: r.message ?? "Tamam." } : { ok: false, text: r.error });
    });
  }

  function onCancel() {
    if (!session.myBookingId) return;
    if (!window.confirm("Rezervasyonunu iptal etmek istiyor musun? Hakkın iade edilir.")) return;
    const bookingId = session.myBookingId;
    run(() => cancel({ bookingId }));
  }

  let status: string | null = null;
  if (started) status = "Geçti";
  else if (wholeClosed) status = `Kapalı: ${session.lanes[0]?.closureReason ?? ""}`;
  else if (notOpen) status = `Rezervasyon ${dateLong(session.opensOn)} açılır`;

  return (
    <article
      className={`grid gap-2.5 py-[18px] md:grid-cols-[13.75rem_minmax(0,1fr)] md:gap-7 md:py-[22px] ${started ? "opacity-50" : ""}`}
    >
      <div>
        <h2 className="whitespace-nowrap text-[1.5625rem] font-bold leading-tight tracking-tight tabular-nums md:text-[1.75rem]">
          {range}
        </h2>
        {session.myLane ? (
          <p className="mt-1 md:mt-2">
            <span className="chip">Kulvar {session.myLane}&apos;desin</span>
          </p>
        ) : (
          status && <p className="mt-1 text-[0.9375rem] text-mist md:mt-2">{status}</p>
        )}
      </div>

      <div className="min-w-0">
        <ul className="space-y-1">
          {session.lanes.map((lane) => {
            const isMine = session.myLane === lane.lane;
            const full = lane.booked >= lane.capacity;
            let action: React.ReactNode = null;

            if (isMine) {
              action = canCancel ? (
                <Button variant="danger" small onClick={onCancel} disabled={pending} aria-label={`${range}, Kulvar ${lane.lane} rezervasyonunu iptal et`}>
                  İptal et
                </Button>
              ) : (
                <span className="text-[0.8125rem] text-mist">İptal süresi geçti</span>
              );
            } else if (lane.isClosed) {
              action = null;
            } else if (full) {
              action = <span className="font-semibold text-rope">Dolu</span>;
            } else if (!started && !notOpen && !session.myLane && canBook) {
              action = (
                <Button
                  small
                  onClick={() => run(() => book({ sessionId: session.id, lane: lane.lane }))}
                  disabled={pending}
                  aria-label={`${range}, Kulvar ${lane.lane} için yer ayır`}
                >
                  Yer ayır
                </Button>
              );
            }

            return (
              <li
                key={lane.lane}
                className={`-mx-2.5 grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-x-3 gap-y-1.5 rounded-ctl px-2.5 py-2 md:grid-cols-[5.5rem_minmax(0,1fr)_3.4rem_8.5rem] md:gap-x-4 ${
                  isMine ? "bg-sun-soft" : ""
                }`}
              >
                <span className="whitespace-nowrap font-semibold">Kulvar {lane.lane}</span>
                {lane.isClosed ? (
                  <p className="col-span-full row-start-2 text-[0.9375rem] text-rope md:col-span-2 md:row-start-auto">
                    Kapalı{!wholeClosed && lane.closureReason ? `: ${lane.closureReason}` : ""}
                  </p>
                ) : (
                  <>
                    <LaneMeter
                      booked={lane.booked}
                      capacity={lane.capacity}
                      tone={isMine ? "bg-sun" : full ? "bg-rope" : "bg-lane"}
                    />
                    <span
                      className={`text-right text-[1.0625rem] font-semibold tabular-nums ${full ? "text-rope" : ""}`}
                      aria-hidden="true"
                    >
                      {lane.booked}/{lane.capacity}
                    </span>
                  </>
                )}
                <div className="text-right">{action}</div>
              </li>
            );
          })}
        </ul>

        {feedback && (
          <div className="mt-3">
            <Notice tone={feedback.ok ? "success" : "error"}>{feedback.text}</Notice>
          </div>
        )}
      </div>
    </article>
  );
}

/** Kulvar doluluğu: düz çubuk. Telefonda kulvar satırının altına iner. */
function LaneMeter({ booked, capacity, tone }: { booked: number; capacity: number; tone: string }) {
  const pct = Math.min(100, Math.round((booked / capacity) * 100));
  return (
    <div
      role="img"
      aria-label={`${capacity} kişilik kulvarda ${booked} kişi`}
      className="col-span-full row-start-2 h-2.5 overflow-hidden rounded-[5px] bg-foam-dim shadow-[inset_0_0_0_1px_theme(colors.line)] md:col-span-1 md:row-start-auto"
    >
      <div className={`h-full rounded-[5px] transition-[width] duration-300 ${tone}`} style={{ width: `${pct}%` }} />
    </div>
  );
}
