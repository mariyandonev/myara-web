import { track } from "@vercel/analytics";

export type StoreClickProps = {
  store: "ios" | "android" | "premium";
  source: string;
};

export function trackStoreClick(props: StoreClickProps) {
  track("store_click", props);
}
