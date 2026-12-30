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
      { name: "Warnadoone Ski Boat Club", note: "Angling and ski boats", value: "031 916 4030", href: "https://warnadooneskiboatc.wixsite.com/website" },
      { name: "Amanzimtoti Canoe Club", note: "Based at Warner Beach" },
    ],
    source: profile,
  },
  {
    title: "Doctors",
    warning: "From a medical scheme's provider list. Phone before you visit.",
    items: [
      { name: "Dr A Neser", note: "Coastline House, 129 Kingsway, Warner Beach", value: "031 942 6630" },
      { name: "Dr N Joosub", note: "6 Sykes Road, Kingsburgh", value: "031 905 2272" },
      { name: "Dr S Pillay", note: "Seadoone Medical Centre, Doonside", value: "031 903 8333" },
      { name: "Dr S Govender", note: "Seadoone Mall, Doonside", value: "031 901 0113" },
    ],
    source: {
      label: "GEMS family practitioner list",
      href: "https://www.gems.gov.za/-/media/Healthcare-Providers-PDFS/Network-of-healthcare-providers-pdfs-monthly-update/Primary-healthcare/Family-Practitioner/REO/REO1_014KZN.ashx?la=en",
    },
  },
  {
    title: "Vets",
    warning: "Phone before you visit. Some listings are several years old.",
    items: [
      { name: "Seadoone Veterinary Clinic", note: "76 School Road, Doon Heights", value: "031 903 3664" },
      { name: "Athlone Park Vet Clinic", note: "657 Kingsway, listed in 2022", value: "031 904 3951" },
      { name: "Amanzimtoti Veterinary Clinic", note: "5 Kort Street, by appointment", value: "031 903 4635" },
    ],
    source: { label: "Seadoone", href: "https://seadoonevet.co.za/" },
    also: [
      { label: "Medpages", href: "https://www.medpages.info/sf/index.php?page=organisation&orgcode=361345" },
      { label: "Petz", href: "https://www.petz.co.za/vet-directory/1644/amanzimtoti-veterinary-clinic/" },
    ],
  },
  {
    title: "Running and athletics",
    warning: "Times can change. Confirm with the club.",
    items: [
      { name: "Amanzimtoti Athletics Club", note: "Hutchison Park, Wednesday time trials", href: "https://totiac.com/" },
      {
        name: "Warners Social Striders",
        note: "Radbourne Road, Monday, Tuesday and Thursday at 17:15",
        href: "https://runclubnearme.co.za/clubs/warners-social-striders",
      },
      { name: "Amanzimtoti parkrun", note: "Saturdays at 08:00", href: "https://www.parkrun.co.za/amanzimtoti/" },
    ],
    source: { label: "Amanzimtoti Athletics Club", href: "https://totiac.com/" },
    also: [
      { label: "Run Club Near Me", href: "https://runclubnearme.co.za/clubs/warners-social-striders" },
      { label: "parkrun", href: "https://www.parkrun.co.za/amanzimtoti/" },
    ],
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
