"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/components/ui";
import RulesText from "./RulesText";
import { readAcceptance, saveAcceptance } from "./acceptance";
import type { RuleGroup } from "@/lib/rules";

/**
 * İlk girişte üstten kayarak inen kurallar penceresi. Sadece "Okudum, onaylıyorum" ile kapanır
 * (Esc ve arka plan tıklaması kapatmaz); onaylandıktan sonra bir daha açılmaz.
 */
export default function RulesGate({ userId, groups }: { userId: string; groups: RuleGroup[] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const accepted = useRef(true);

  useEffect(() => {
    const dialog = ref.current;
    accepted.current = readAcceptance(userId) !== null;
    if (!dialog || accepted.current) return;

    const open = () => {
      if (!dialog.open) dialog.showModal();
    };
    const onCancel = (e: Event) => e.preventDefault();
    const onClose = () => {
      if (!accepted.current) open();
    };
    dialog.addEventListener("cancel", onCancel);
    dialog.addEventListener("close", onClose);
    open();
    return () => {
      dialog.removeEventListener("cancel", onCancel);
      dialog.removeEventListener("close", onClose);
    };
  }, [userId]);

  function accept() {
    accepted.current = true;
    saveAcceptance(userId);
    ref.current?.close();
  }

  return (
    <dialog ref={ref} aria-labelledby="rules-title" className="rules-dialog">
      <div className="px-[18px] pb-6 pt-[calc(1.625rem+env(safe-area-inset-top))] md:px-8">
        <h2 id="rules-title" className="text-3xl font-bold leading-tight">
          Havuz kuralları
        </h2>
        <p className="mb-5 mt-1.5 text-mist">
          Rezervasyon yapmadan önce bir kez oku ve onayla. Kurallara daha sonra Profil sayfasından da ulaşabilirsin.
        </p>
        <RulesText groups={groups} />
        <div className="mt-6 flex justify-end border-t border-line pt-[18px]">
          <Button onClick={accept} autoFocus className="w-full px-6 py-3 text-[1.0625rem] md:w-auto">
            Okudum, onaylıyorum
          </Button>
        </div>
      </div>
    </dialog>
  );
}
