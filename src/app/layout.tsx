import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic, Lalezar } from "next/font/google";
import "./globals.css";

const displayFont = Lalezar({
  variable: "--font-lalezar",
  weight: "400",
  subsets: ["arabic", "latin"],
});

const bodyFont = IBM_Plex_Sans_Arabic({
  variable: "--font-plex-arabic",
  weight: ["400", "500", "700"],
  subsets: ["arabic", "latin"],
});

export const metadata: Metadata = {
  title: "ScamCity | مدينة الاحتيال",
  description:
    "لعبة توعية تفاعلية ضد الاحتيال: ادخل المدينة، حل السيناريوهات، واكشف المحتالين.",
};

export const viewport: Viewport = {
  themeColor: "#0b0a1a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${displayFont.variable} ${bodyFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
