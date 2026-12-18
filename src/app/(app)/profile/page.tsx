import { redirect } from "next/navigation";
import { getProfile } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { fetchMyStatus, fetchSettings } from "@/lib/data/member";
import { poolRules } from "@/lib/rules";
import { dateWithYear, monthLabel } from "@/lib/time";
import { PageTitle, Row } from "@/components/ui";
import RulesText from "@/components/rules/RulesText";
import AcceptedNote from "@/components/rules/AcceptedNote";
import NameForm from "./NameForm";
import PasswordForm from "./PasswordForm";
import MfaSection from "./MfaSection";

function nameLockedUntil(changedAt: string | null): string | null {
  if (!changedAt) return null;
  const unlock = new Date(new Date(changedAt).getTime() + 30 * 86_400_000);
  return unlock.getTime() > Date.now() ? dateWithYear(unlock.toISOString().slice(0, 10)) : null;
}

export default async function ProfilePage() {
  const profile = await getProfile();
  if (!profile) redirect("/login");
  const supabase = await createClient();
  const [months, settings] = await Promise.all([fetchMyStatus(supabase), fetchSettings(supabase)]);

  return (
    <div>
      <div className="mb-5">
        <PageTitle>Profil</PageTitle>
      </div>

      <Row title="Üyelik" description="Haklar sadece o ayın seansları için geçerlidir, sonraki aya geçmez.">
        {months.length === 0 ? (
          <p>Aktif üyeliğin yok. Üyelik için yönetimle görüş.</p>
        ) : (
          <ul className="divide-y divide-line">
            {months.map((m) => (
              <li key={m.month} className="flex items-baseline justify-between py-2 first:pt-0">
                <span>{monthLabel(m.month)}</span>
                <span className="text-mist">
                  <span className="font-semibold text-deep tabular-nums">
                    {m.credits - m.used}/{m.credits}
                  </span>{" "}
                  hak kaldı
                </span>
              </li>
            ))}
          </ul>
        )}
      </Row>

      <Row title="Havuz kuralları" description={<AcceptedNote userId={profile.id} />}>
        <RulesText groups={poolRules(settings)} />
      </Row>

      <Row title="Bilgilerin" description={`Giriş e-postan: ${profile.email}`}>
        <div className="max-w-md">
          <NameForm currentName={profile.name} lockedUntil={nameLockedUntil(profile.nameChangedAt)} />
        </div>
      </Row>

      <Row title="Şifre" description="Değiştirmek için mevcut şifreni de girmen gerekir.">
        <div className="max-w-md">
          <PasswordForm />
        </div>
      </Row>

      <Row title="İki adımlı doğrulama">
        <div className="max-w-md">
          <MfaSection />
        </div>
      </Row>
    </div>
  );
}
