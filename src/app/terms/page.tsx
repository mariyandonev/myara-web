import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms that govern your use of Myara.",
};

export default function Page() {
  return <LegalPage slug="terms" />;
}
