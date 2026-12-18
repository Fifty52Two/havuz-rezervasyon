import type { Settings } from "@/types";

export interface RuleGroup {
  title: string;
  items: string[];
}

// ÖRNEK METİN: GTÜ'nün gerçek havuz kuralları yönetimden alınıp burada güncellenmeli.
const IN_POOL: string[] = [
  "Bone takmak zorunludur.",
  "Havuza girmeden önce duş al.",
  "Kendi kulvarında yüz; kulvarda sağ taraftan git.",
  "Seans bitince havuzdan çık; sonraki grup bekliyor olabilir.",
];

/** İlk girişteki onay penceresinde ve Profil'de gösterilen kurallar. Rezervasyon maddeleri güncel ayarlardan gelir. */
export function poolRules(s: Settings): RuleGroup[] {
  const booking = ["Seanslar 1 saattir; yer ayırırken kulvarını seçersin."];
  booking.push(`Rezervasyonlar ${s.bookingWindowDays} gün önceden açılır.`);
  if (s.dailyLimit > 0) booking.push(`Günde en fazla ${s.dailyLimit} rezervasyon yapabilirsin.`);
  booking.push(
    s.minCancelHours > 0
      ? `Rezervasyonunu seans başlamadan en geç ${s.minCancelHours} saat önce iptal edebilirsin; hakkın iade edilir.`
      : "Rezervasyonunu seans başlayana kadar iptal edebilirsin; hakkın iade edilir."
  );
  booking.push("Aylık hakların sadece o ayın seansları için geçerlidir; kullanmadığın haklar sonraki aya geçmez.");
  booking.push("Yönetim bir seansı kapatırsa rezervasyonun iptal edilir, hakkın iade edilir ve sana e-posta gelir.");
  return [
    { title: "Rezervasyon ve iptal", items: booking },
    { title: "Havuzda", items: IN_POOL },
  ];
}
