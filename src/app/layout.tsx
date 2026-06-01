import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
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

const SITE_URL = "https://myara.com";
const DESCRIPTION =
  "Track every expense, hit your savings goals, and see next month coming — all in one calm, beautiful app.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Myara — Money, finally on your side.",
    template: "%s · Myara",
  },
  description: DESCRIPTION,
  applicationName: "Myara",
  appleWebApp: { capable: true, title: "Myara", statusBarStyle: "black-translucent" },
  openGraph: {
    type: "website",
    siteName: "Myara",
    title: "Myara — Money, finally on your side.",
    description: DESCRIPTION,
    url: SITE_URL,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Myara — Money, finally on your side.",
    description: DESCRIPTION,
    creator: "@myara_app",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#070F1F",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-bg text-text-primary antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
