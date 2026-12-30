import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";
import { COUNCIL_GROUPS } from "@/lib/council";

export const metadata: Metadata = { title: "Council and notices | Warner Beach" };

export default function CouncilPage() {
  return <InfoPage title="Council and notices" intro="Who to contact at eThekwini Municipality." groups={COUNCIL_GROUPS} />;
}
