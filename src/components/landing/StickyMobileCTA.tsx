"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { storeLinks } from "@/lib/storeLinks";
import { trackStoreClick } from "@/lib/analytics";

type OS = "ios" | "android" | "other";

function detectOS(): OS {
  if (typeof navigator === "undefined") return "other";
  const ua = navigator.userAgent;
  if (/iPhone|iPad|iPod/i.test(ua)) return "ios";
  if (/Android/i.test(ua)) return "android";
  return "other";
}

export function StickyMobileCTA() {
  const [visible, setVisible] = useState(false);
  const [os, setOS] = useState<OS>("other");

  useEffect(() => {
    setOS(detectOS());

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setVisible(window.scrollY > window.innerHeight * 0.6);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const href = os === "android" ? storeLinks.playStore : storeLinks.appStore;
  const badge = os === "android" ? "/badges/play-store.svg" : "/badges/app-store.svg";
  const badgeAlt = os === "android" ? "Get it on Google Play" : "Download on the App Store";

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-x-3 bottom-3 z-50 flex items-center justify-between gap-3 rounded-2xl border border-border bg-[#070F1F]/90 px-4 py-3 shadow-2xl backdrop-blur-xl transition-all duration-300 md:hidden ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-text-primary">Get Myara — Free</p>
        <p className="truncate text-xs text-text-muted">Track. Budget. Forecast.</p>
      </div>
      <a
        href={href}
        target="_blank"
        rel="noopener"
        data-store={os === "android" ? "android" : "ios"}
        data-source="sticky-mobile"
        onClick={() =>
          trackStoreClick({ store: os === "android" ? "android" : "ios", source: "sticky-mobile" })
        }
        className="shrink-0"
        aria-label={badgeAlt}
      >
        <Image src={badge} alt={badgeAlt} width={120} height={38} />
      </a>
    </div>
  );
}
