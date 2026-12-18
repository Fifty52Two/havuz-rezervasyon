import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { fetchMyBookings, fetchSettings } from "@/lib/data/member";
import { dateLong, hoursUntil, sessionRange } from "@/lib/time";
import { PageTitle, Row } from "@/components/ui";
import CancelButton from "./CancelButton";
import type { MyBooking } from "@/types";

function statusText(b: MyBooking): string {
  if (b.status === "cancelled_by_user") return "İptal ettin";
  if (b.status === "cancelled_by_admin") return `Yönetim iptal etti${b.cancelReason ? `: ${b.cancelReason}` : ""}`;
  return "Tamamlandı";
}

export default async function ReservationsPage() {
  const supabase = await createClient();
  const [bookings, settings] = await Promise.all([fetchMyBookings(supabase), fetchSettings(supabase)]);

  const upcoming = bookings
    .filter((b) => b.status === "active" && hoursUntil(b.startsAt) > 0)
    .sort((a, b) => a.startsAt.localeCompare(b.startsAt));
  const history = bookings.filter((b) => !upcoming.includes(b));

  return (
    <div>
      <div className="mb-5">
        <PageTitle>Rezervasyonlarım</PageTitle>
      </div>

      <Row
        title="Yaklaşan"
        description={settings.minCancelHours > 0 ? `İptal: seanstan en geç ${settings.minCancelHours} saat önce` : undefined}
      >
        {upcoming.length === 0 ? (
          <p>
            Yaklaşan rezervasyonun yok.{" "}
            <Link href="/" className="text-lane underline decoration-lane/40 underline-offset-4 hover:decoration-lane">
              Takvimden seans seç
            </Link>
          </p>
        ) : (
          <ul className="divide-y divide-line">
            {upcoming.map((b) => (
              <li key={b.id} className="flex items-center justify-between gap-3 py-3 first:pt-0">
                <div>
                  <p className="font-semibold tabular-nums">
                    {dateLong(b.date)} · {sessionRange(b.time)}
                  </p>
                  <p className="text-[0.9375rem] text-mist">Kulvar {b.lane}</p>
                </div>
                {hoursUntil(b.startsAt) >= settings.minCancelHours ? (
                  <CancelButton bookingId={b.id} />
                ) : (
                  <span className="text-[0.8125rem] text-mist">İptal süresi geçti</span>
                )}
              </li>
            ))}
          </ul>
        )}
      </Row>

      <Row title="Geçmiş">
        {history.length === 0 ? (
          <p className="text-mist">Henüz geçmiş rezervasyonun yok.</p>
        ) : (
          <ul className="divide-y divide-line">
            {history.map((b) => (
              <li key={b.id} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 py-2.5 first:pt-0">
                <span className="tabular-nums">
                  {dateLong(b.date)} · {sessionRange(b.time)} · Kulvar {b.lane}
                </span>
                <span className={`text-[0.9375rem] ${b.status === "active" ? "text-mist" : "text-rope"}`}>{statusText(b)}</span>
              </li>
            ))}
          </ul>
        )}
      </Row>
    </div>
  );
}
