import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { recoveryCookieName, signRecovery } from "@/lib/recovery";

/** Yalnızca site içi yollara yönlendir (OWASP A01: açık yönlendirme engeli). */
function safeNext(value: string | null): string {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) return "/";
  return value;
}

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type");
  const next = safeNext(searchParams.get("next"));

  const supabase = await createClient();

  if (tokenHash && (type === "recovery" || type === "signup" || type === "email")) {
    const { error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type });
    if (!error) {
      if (type === "recovery") {
        // Şifre sıfırlama izni: /reset-password sadece bu kısa ömürlü, imzalı çerezle açılır.
        // Böylece zaten giriş yapmış biri o sayfaya gidip mevcut şifre sorulmadan şifre değiştiremez.
        const { data } = await supabase.auth.getUser();
        const res = NextResponse.redirect(`${origin}/reset-password`);
        if (data.user) {
          const { value, maxAge } = signRecovery(data.user.id);
          res.cookies.set(recoveryCookieName, value, { httpOnly: true, secure: true, sameSite: "strict", path: "/", maxAge });
        }
        return res;
      }
      return NextResponse.redirect(`${origin}${next}`);
    }
  } else if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(`${origin}${next}`);
  }

  return NextResponse.redirect(`${origin}/login?error=link_expired`);
}
