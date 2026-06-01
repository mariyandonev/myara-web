"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";
import { trackStoreClick, type StoreClickProps } from "@/lib/analytics";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  track: StoreClickProps;
};

export function TrackedAnchor({ children, track, ...rest }: Props) {
  return (
    <a {...rest} onClick={() => trackStoreClick(track)}>
      {children}
    </a>
  );
}
