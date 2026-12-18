import type { Config } from "tailwindcss";

// Renkler havuzdan: su, köpük (yüzeyler), derin su (metin), kulvar mavisi, güneş (senin yerin), kulvar ipi kırmızısı.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        water: "#2AB4ED", // havuz suyu: hareketli zeminin rengi (doku yüklenmezse görünür)
        foam: { DEFAULT: "#F2FBFE", dim: "#E2F4FB" }, // yüzeyler: beyaz değil, suyun açık tonu
        deep: "#0B3954", // metin: siyah değil, derin havuz laciverti
        lane: "#0C7BB3", // birincil eylem, doluluk çubuğu
        sun: { DEFAULT: "#F5B83D", soft: "#FFF2D2" }, // senin yerin, bilgi notları
        rope: "#C23B34", // dolu / kapalı / tehlikeli eylem
        mint: "#1E8F7A", // başarı mesajı
        line: "#CBE6F1", // ayırıcı çizgiler
        mist: "#4C6E82", // ikincil metin
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        ctl: "10px", // buton, giriş alanı, satır
        sheet: "18px", // suyun üstündeki yüzeyler
      },
      boxShadow: {
        // Yüzey suyun üstünde duruyor: üstte ince ışık kenarı, altta mavi gölge.
        float: "inset 0 0 0 1px rgba(255,255,255,.85), 0 1px 0 rgba(3,58,96,.10), 0 22px 44px -20px rgba(3,58,96,.60)",
      },
    },
  },
  plugins: [],
};

export default config;
