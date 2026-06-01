import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://myara.com"),
  title: {
    default: "Myara — Money, finally on your side.",
    template: "%s · Myara",
  },
  description:
    "Track every expense, hit your savings goals, and see next month coming — all in one calm, beautiful app.",
  applicationName: "Myara",
  appleWebApp: { capable: true, title: "Myara", statusBarStyle: "black-translucent" },
};

export const viewport: Viewport = {
  themeColor: "#070F1F",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-bg text-text-primary antialiased">{children}</body>
    </html>
  );
}
