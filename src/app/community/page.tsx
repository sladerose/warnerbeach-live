import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";
import { COMMUNITY_GROUPS } from "@/lib/community";

export const metadata: Metadata = { title: "Community life | Warner Beach" };

export default function CommunityPage() {
  return <InfoPage title="Community life" intro="Schools, clubs, doctors and vets in and around Warner Beach." groups={COMMUNITY_GROUPS} />;
}
