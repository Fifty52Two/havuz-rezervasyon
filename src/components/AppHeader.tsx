"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logout } from "@/lib/actions/auth";
import { LaneMark } from "@/components/ui";
import FeedbackButton from "@/components/FeedbackButton";

const LINKS = [
  { href: "/", label: "Takvim" },
  { href: "/reservations", label: "Rezervasyonlarım" },
  { href: "/profile", label: "Profil" },
];

const QUIET = "rounded-ctl px-3 py-2 font-semibold text-mist hover:bg-foam-dim hover:text-deep";

/** Suyun üstünde, rezervasyon sayfasıyla aynı hizada yüzen menü. */
export default function AppHeader({ name, isAdmin }: { name: string; isAdmin: boolean }) {
  const pathname = usePathname();
  const links = isAdmin ? [...LINKS, { href: "/admin", label: "Yönetim" }] : LINKS;

  return (
    <header className="gut pt-3 md:pt-5">
      <div className="col sheet flex flex-wrap items-center gap-x-7 gap-y-1.5 rounded-[14px] p-2 md:py-2 md:pl-3.5 md:pr-2.5">
        <Link href="/" className="flex items-center gap-2.5 px-1.5 text-[1.375rem] font-bold tracking-tight md:px-0">
          <LaneMark size={30} />
          GTÜ Havuz
        </Link>

        <nav aria-label="Ana menü" className="order-last w-full overflow-x-auto md:order-none md:w-auto">
          <ul className="flex gap-1 font-semibold">
            {links.map((l) => {
              const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    className={`block whitespace-nowrap rounded-ctl px-3 py-2 md:px-3.5 ${
                      active
                        ? "bg-foam-dim text-deep shadow-[inset_0_-3px_0_theme(colors.lane)]"
                        : "text-mist hover:bg-foam-dim hover:text-deep"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1 text-[0.9375rem]">
          <span className="hidden px-2 text-mist lg:inline">{name}</span>
          <FeedbackButton className={QUIET} />
          <form action={logout}>
            <button type="submit" className={QUIET}>
              Çıkış
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
