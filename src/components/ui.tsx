import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "danger" | "quiet";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-lane text-white hover:bg-deep disabled:bg-lane/50",
  secondary: "text-deep shadow-[inset_0_0_0_1.5px_theme(colors.line)] hover:bg-foam-dim disabled:opacity-50",
  danger: "text-rope shadow-[inset_0_0_0_1.5px_#EDBDB9] hover:bg-rope hover:text-white hover:shadow-none disabled:opacity-50",
  quiet: "text-lane underline decoration-lane/40 underline-offset-4 hover:decoration-lane disabled:opacity-50",
};

export function Button({
  variant = "primary",
  small = false,
  className = "",
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; small?: boolean }) {
  const size = variant === "quiet" ? "" : small ? "rounded-ctl px-3.5 py-2 text-[0.9375rem]" : "rounded-ctl px-5 py-2.5";
  return (
    <button
      type={type}
      className={`whitespace-nowrap font-semibold transition-colors disabled:cursor-not-allowed ${size} ${VARIANTS[variant]} ${className}`}
      {...props}
    />
  );
}

export function Field({
  label,
  id,
  hint,
  className = "",
  ...input
}: InputHTMLAttributes<HTMLInputElement> & { label: string; id: string; hint?: string }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-[0.9375rem] font-semibold">
        {label}
      </label>
      <input
        id={id}
        name={input.name ?? id}
        className="w-full rounded-ctl border border-line bg-white px-3 py-2.5 text-deep placeholder:text-mist/60 focus:border-lane disabled:bg-foam-dim disabled:text-mist"
        {...input}
      />
      {hint && <p className="mt-1.5 text-sm text-mist">{hint}</p>}
    </div>
  );
}

export function Notice({ tone, children }: { tone: "error" | "success" | "info"; children: ReactNode }) {
  const styles = {
    error: "bg-rope/10 text-rope",
    success: "bg-mint/10 text-mint",
    info: "bg-sun-soft text-deep",
  }[tone];
  return (
    <p role={tone === "error" ? "alert" : "status"} className={`rounded-ctl px-3 py-2 text-[0.9375rem] ${styles}`}>
      {children}
    </p>
  );
}

export function PageTitle({ children }: { children: ReactNode }) {
  return <h1 className="text-[clamp(2rem,4vw,2.75rem)] font-bold leading-tight tracking-tight">{children}</h1>;
}

/** Sayfa bölümü: geniş ekranda solda başlık sütunu, sağda içerik; bölümler ince çizgiyle ayrılır. */
export function Row({ title, description, children }: { title: string; description?: ReactNode; children: ReactNode }) {
  return (
    <section className="grid gap-3 border-t border-line py-6 md:grid-cols-[13.75rem_minmax(0,1fr)] md:gap-7">
      <div>
        <h2 className="text-[1.375rem] font-bold leading-tight">{title}</h2>
        {description && <div className="mt-1.5 text-[0.9375rem] text-mist">{description}</div>}
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

/** Logo: havuz mavisi zeminde üç kulvar. */
export function LaneMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" className="shrink-0">
      <rect width="40" height="40" rx="10" fill="#0C7BB3" />
      <rect x="7" y="9" width="26" height="4" rx="2" fill="#FFFFFF" />
      <rect x="7" y="18" width="26" height="4" rx="2" fill="#FFFFFF" />
      <rect x="7" y="27" width="26" height="4" rx="2" fill="#FFFFFF" />
    </svg>
  );
}
