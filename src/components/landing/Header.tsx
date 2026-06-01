"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled ? "bg-[#070F1F]/90 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2" aria-label="Myara home">
          <Image src="/wordmark.svg" alt="Myara" width={96} height={22} priority />
        </Link>
        <a
          href="#hero"
          className="rounded-[12px] bg-accent px-4 py-2 text-sm font-semibold text-accent-text transition-colors hover:bg-accent-hover"
          data-source="header"
        >
          Download
        </a>
      </div>
    </header>
  );
}
