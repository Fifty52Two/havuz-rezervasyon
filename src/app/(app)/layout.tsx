import { redirect } from "next/navigation";
import { getProfile } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { fetchSettings } from "@/lib/data/member";
import { poolRules } from "@/lib/rules";
import AppHeader from "@/components/AppHeader";
import RulesGate from "@/components/rules/RulesGate";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const profile = await getProfile();
  if (!profile) redirect("/login");
  const settings = await fetchSettings(await createClient());

  return (
    <div className="min-h-screen">
      <AppHeader name={profile.name} isAdmin={profile.isAdmin} />
      <div className="gut pb-12 pt-2.5 md:pb-24 md:pt-3.5">
        <main className="col sheet px-4 pb-1.5 pt-5 md:px-8 md:pb-3 md:pt-7">{children}</main>
      </div>
      <RulesGate userId={profile.id} groups={poolRules(settings)} />
    </div>
  );
}
