import type { InfoGroup } from "@/components/InfoPage";

// eThekwini Municipality contacts. Sources checked 30 December 2026.
const CITY = "https://www.durban.gov.za/page";
const water = { label: "eThekwini Municipality", href: `${CITY}/water-and-sanitation-services` };

export const COUNCIL_GROUPS: InfoGroup[] = [
  {
    title: "Your ward",
    warning: "Ward 97 is taken from a news report. Check it against the municipal ward map.",
    items: [
      { name: "Ward", note: "Warner Beach, Ward 97", href: `${CITY}/ethekwini-municipality-ward-maps` },
      { name: "Council switchboard", note: "Ask for the ward councillor", value: "031 311 1111" },
      { name: "General enquiries", value: "Email", href: "mailto:sizakala@durban.gov.za" },
    ],
    source: {
      label: "South Coast Sun, 8 October 2026",
      href: "https://www.citizen.co.za/south-coast-sun/news-headlines/2026/10/08/almond-road-reservoir-work-still-in-progress/",
    },
  },
  {
    title: "Report a fault",
    items: [
      { name: "Online fault reporting", note: "Water and refuse", href: "https://ethekwinifaults.durban.gov.za" },
      { name: "Electricity by WhatsApp", value: "064 761 7930", whatsapp: true },
      { name: "Electricity by email", value: "Email", href: "mailto:electricity.faults@durban.gov.za" },
      { name: "Water by WhatsApp", value: "073 148 3477", whatsapp: true },
      { name: "Refuse, bins and dumping", value: "031 311 8804" },
    ],
    source: { label: "eThekwini Municipality", href: `${CITY}/report-a-problem` },
  },
  {
    title: "Kingsburgh Sizakala centre",
    items: [
      { name: "729 Mayors Mews, Kingsburgh", note: "Accounts, faults, complaints and forms" },
      { name: "Weekdays", note: "07:30 to 15:30" },
      { name: "Saturdays", note: "07:30 to 11:30" },
    ],
    source: water,
  },
  {
    title: "Accounts and licences",
    items: [
      { name: "Billing and meter readings", note: "WhatsApp", value: "064 761 7930", whatsapp: true },
      { name: "Online services", href: "https://eservices.durban.gov.za" },
      { name: "Driver licence bookings, Winklespruit", value: "031 322 9373" },
      { name: "Driver licence enquiries", value: "031 916 5581" },
    ],
    source: { label: "eThekwini Municipality", href: `${CITY}/applications-licenses-permits` },
  },
  {
    title: "Notices",
    items: [
      { name: "Municipal press statements", href: "https://www.durban.gov.za/pages/government/media" },
      {
        name: "Beach water quality",
        note: "Results dated 24 December 2026",
        href: "https://www.durban.gov.za/uploads/0000/12/2026/12/24/beachwaterqualityresults24dec2026.pdf",
      },
    ],
    source: { label: "eThekwini Municipality", href: "https://www.durban.gov.za/" },
  },
];
