import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";
import { CONTACT_GROUPS } from "@/lib/emergency";

export const metadata: Metadata = { title: "Emergency and utilities | Warner Beach" };

export default function EmergencyPage() {
  return (
    <InfoPage
      title="Emergency and utilities"
      intro="Select a number to call it."
      groups={CONTACT_GROUPS}
    />
  );
}
