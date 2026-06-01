import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Myara collects, uses, and protects personal data.",
};

export default function Page() {
  return <LegalPage slug="privacy" />;
}
