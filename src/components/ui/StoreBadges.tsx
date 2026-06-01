"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { storeLinks } from "@/lib/storeLinks";
import { trackStoreClick } from "@/lib/analytics";

type OS = "ios" | "android" | "other";
type Size = "md" | "lg";

function detectOS(): OS {
  if (typeof navigator === "undefined") return "other";
  const ua = navigator.userAgent;
  if (/iPhone|iPad|iPod/i.test(ua)) return "ios";
  if (/Android/i.test(ua)) return "android";
  return "other";
}

type Props = {
  size?: Size;
  source?: string;
  className?: string;
};

export function StoreBadges({ size = "lg", source = "unknown", className = "" }: Props) {
  const [os, setOS] = useState<OS>("other");

  useEffect(() => {
    setOS(detectOS());
  }, []);

  const dims = size === "lg" ? { w: 180, h: 56 } : { w: 140, h: 44 };

  const ios = (
    <a
      key="ios"
      href={storeLinks.appStore}
      target="_blank"
      rel="noopener"
      data-store="ios"
      data-source={source}
      onClick={() => trackStoreClick({ store: "ios", source })}
      className="inline-block transition-transform hover:scale-[1.03] active:scale-[0.98]"
      aria-label="Download on the App Store"
    >
      <Image
        src="/badges/app-store.svg"
        alt="Download on the App Store"
        width={dims.w}
        height={dims.h}
        priority
      />
    </a>
  );

  const android = (
    <a
      key="android"
      href={storeLinks.playStore}
      target="_blank"
      rel="noopener"
      data-store="android"
      data-source={source}
      onClick={() => trackStoreClick({ store: "android", source })}
      className="inline-block transition-transform hover:scale-[1.03] active:scale-[0.98]"
      aria-label="Get it on Google Play"
    >
      <Image
        src="/badges/play-store.svg"
        alt="Get it on Google Play"
        width={dims.w}
        height={dims.h}
        priority
      />
    </a>
  );

  const order = os === "android" ? [android, ios] : [ios, android];

  return <div className={`flex flex-wrap items-center gap-3 ${className}`}>{order}</div>;
}
