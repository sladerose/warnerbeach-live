import type { InfoGroup } from "@/components/InfoPage";

// Community organisations. Sources checked 30 December 2026. No personal
// names or numbers.
const profile = {
  label: "Team Seven area profile",
  href: "https://www.teamseven.co.za/area-profiles/kingsburgh/warner-beach/",
};
const listed = "From a local listing. Please confirm details with the organisation.";

export const COMMUNITY_GROUPS: InfoGroup[] = [
  {
    title: "Schools",
    warning: listed,
    items: [
      { name: "Warner Beach Preparatory School", href: "https://warnersprep.co.za" },
      { name: "Warner Beach Senior Primary School" },
      { name: "Kingsway High School", note: "Amanzimtoti" },
    ],
    source: profile,
  },
  {
    title: "Surf, sea and sport",
    warning: "Swim only where lifeguards are on duty and flags are flying.",
    items: [
      { name: "Warnadoone Life Saving Club", note: "Baggies Beach, runs Nippers" },
      { name: "Warnadoone Ski Boat Club", href: "https://warnadooneskiboatc.wixsite.com/website" },
      { name: "Amanzimtoti Canoe Club", note: "Based at Warner Beach" },
    ],
    source: profile,
  },
  {
    title: "Places of worship",
    warning: listed,
    items: [{ name: "St Mary's Church", note: "Warner Beach" }],
    source: { label: "Wikipedia", href: "https://en.wikipedia.org/wiki/Warner_Beach" },
  },
  {
    title: "Animals",
    warning: "Reported in 2019. Phone before you visit.",
    items: [{ name: "Toti SPCA thrift shop", note: "115 Kingsway", value: "031 904 2424" }],
    source: {
      label: "South Coast Sun, 11 July 2019",
      href: "https://www.citizen.co.za/south-coast-sun/145923/amanzimtoti-spca-opens-new-thrift-shop-warner-beach/",
    },
  },
  {
    title: "Environment",
    warning: "Last reported in 2023.",
    items: [{ name: "Tidy Towns Amanzimtoti", href: "https://www.facebook.com/groups/1106527176666462" }],
    source: {
      label: "South Coast Sun, 24 August 2023",
      href: "https://www.citizen.co.za/south-coast-sun/232461/tidy-towns-transforms-the-town/",
    },
  },
];
