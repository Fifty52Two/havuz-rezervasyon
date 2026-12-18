"use client";

import Link from "next/link";
import { Suspense, useEffect, useState, useTransition } from "react";
import { useSearchParams } from "next/navigation";
import { resendVerification } from "@/lib/actions/auth";
import { Button, Notice } from "@/components/ui";

function VerifyInfo() {
  const email = useSearchParams().get("email") ?? "";
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [countdown, setCountdown] = useState(0);
  const [pending, startTransition] = useTransition();

  useEffect(() => {
    if (countdown <= 0) return;
    const id = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(id);
  }, [countdown]);

  function onResend() {
    setError(null);
    setInfo(null);
    startTransition(async () => {
      const result = await resendVerification({ email });
      if (!result.ok) setError(result.error);
      else {
        setInfo("Bağlantı yeniden gönderildi.");
        setCountdown(60);
      }
    });
  }

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold tracking-tight">E-postanı doğrula</h1>
      <p className="text-sm text-mist">
        <span className="font-semibold text-deep">{email}</span> adresine bir doğrulama bağlantısı gönderdik.
        Gelen kutunu (ve gerekirse spam klasörünü) aç, bağlantıya tıkla; doğrulanınca otomatik giriş yaparsın.
      </p>
      {error && <Notice tone="error">{error}</Notice>}
      {info && <Notice tone="success">{info}</Notice>}
      <p className="text-sm text-mist">
        Bağlantı gelmedi mi?{" "}
        {countdown > 0 ? (
          <span>{countdown} sn sonra tekrar gönderebilirsin.</span>
        ) : (
          <Button variant="quiet" onClick={onResend} disabled={pending || !email}>
            Yeniden gönder
          </Button>
        )}
      </p>
      <div className="rounded-ctl bg-foam-dim px-3 py-2.5 text-sm text-mist">
        Bu adresle zaten bir hesabın varsa yeni bağlantı gelmez.{" "}
        <Link href="/login" className="font-semibold text-lane underline decoration-lane/40 underline-offset-4 hover:decoration-lane">
          Giriş yap
        </Link>{" "}
        ya da{" "}
        <Link href="/forgot-password" className="font-semibold text-lane underline decoration-lane/40 underline-offset-4 hover:decoration-lane">
          şifreni sıfırla
        </Link>
        .
      </div>
    </div>
  );
}

export default function VerifyPage() {
  return (
    <Suspense>
      <VerifyInfo />
    </Suspense>
  );
}
