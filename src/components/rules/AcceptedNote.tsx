"use client";

import { useEffect, useState } from "react";
import { readAcceptance } from "./acceptance";

const FORMAT = new Intl.DateTimeFormat("tr-TR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Europe/Istanbul",
});

/** Profil'de kuralların ne zaman onaylandığını gösterir (onay bu tarayıcıda tutuluyor). */
export default function AcceptedNote({ userId }: { userId: string }) {
  const [text, setText] = useState<string | null>(null);

  useEffect(() => {
    const at = readAcceptance(userId);
    const date = at ? new Date(at) : null;
    setText(date && !Number.isNaN(date.getTime()) ? `Onay tarihi: ${FORMAT.format(date)}` : null);
  }, [userId]);

  return text ? <p>{text}</p> : null;
}
