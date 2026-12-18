import "server-only";
import { createHmac, timingSafeEqual } from "crypto";

// Şifre sıfırlama izni, sıfırlama bağlantısı doğrulanınca imzalanıp çereze yazılır.
// Böylece çerezi elle (ör. devtools) "1" yapmak yetmez; imza sunucu sırrıyla üretilir.
// Sır olarak zaten sunucuya özel olan secret key kullanılır (değeri ifşa olmaz, yalnızca HMAC anahtarı).
const SECRET = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "gelistirme-amacli-gecici-sir";
const COOKIE = "pw_recovery";
const TTL_SEC = 600;

export const recoveryCookieName = COOKIE;

export function signRecovery(userId: string): { value: string; maxAge: number } {
  const exp = Date.now() + TTL_SEC * 1000;
  const mac = createHmac("sha256", SECRET).update(`${userId}.${exp}`).digest("base64url");
  return { value: `${exp}.${mac}`, maxAge: TTL_SEC };
}

export function verifyRecovery(token: string | undefined, userId: string): boolean {
  if (!token) return false;
  const dot = token.indexOf(".");
  if (dot < 1) return false;
  const exp = Number(token.slice(0, dot));
  const mac = token.slice(dot + 1);
  if (!Number.isFinite(exp) || Date.now() > exp) return false;
  const expected = createHmac("sha256", SECRET).update(`${userId}.${exp}`).digest("base64url");
  const a = Buffer.from(mac);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}
