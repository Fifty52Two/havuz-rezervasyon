import { LaneMark } from "@/components/ui";

// Suyun üstünde tek köpük yüzey: solda kısa tanıtım, sağda form. Telefonda üst üste.
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="gut flex min-h-screen items-start py-4 md:items-center md:py-10">
      <div className="col sheet grid overflow-hidden md:grid-cols-2">
        <aside className="flex flex-col gap-10 bg-foam-dim px-6 py-5 md:px-10 md:py-12">
          <div className="flex items-center gap-3">
            <LaneMark size={40} />
            <div>
              <p className="text-2xl font-bold leading-none tracking-tight">GTÜ Havuz</p>
              <p className="mt-1 text-[0.9375rem] text-mist md:hidden">Seans ve kulvar rezervasyonu</p>
            </div>
          </div>
          <div className="mt-auto hidden md:block">
            <p className="text-[2.5rem] font-bold leading-[1.1] tracking-tight">Seansını seç, kulvarında yerini ayır.</p>
            <p className="mt-3 max-w-sm text-mist">Gebze Teknik Üniversitesi yüzme havuzu için seans ve kulvar rezervasyonu.</p>
          </div>
        </aside>
        <main className="px-6 py-8 md:px-12 md:py-12">
          <div className="max-w-sm">{children}</div>
        </main>
      </div>
    </div>
  );
}
