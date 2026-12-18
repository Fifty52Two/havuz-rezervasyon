import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";

// Nunito: yuvarlak hatlı, sıcak ve okunaklı; Türkçe karakterler (latin-ext) dahil. Değişken font, 400–700 kullanılır.
const body = Nunito({
  subsets: ["latin", "latin-ext"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "GTÜ Havuz — Seans Rezervasyonu",
  description: "GTÜ yüzme havuzu seans ve kulvar rezervasyonu",
};

export const viewport: Viewport = {
  themeColor: "#2AB4ED",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={body.variable}>
      <body>
        <div className="pool" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
