import type { InfoGroup } from "@/components/InfoPage";

// Emergency and fault contacts. Sources checked 30 December 2026.
// Add a number only with a source. A group with no warning was read on the
// service's own page or the eThekwini Municipality site.


const SAFETY = "https://www.durban.gov.za/page/public-safety-emergency-services";
const LOCAL = "https://www.amanzimtoti-info.co.za/town/travel_info/useful-numbers";

export const CONTACT_GROUPS: InfoGroup[] = [
  {
    title: "Emergencies",
    source: { label: "eThekwini Municipality", href: SAFETY },
    items: [
      { name: "Police", value: "10111" },
      { name: "Metro police, fire and disaster", value: "031 361 0000", note: "24 hours" },
    ],
  },
  {
    title: "Sea rescue and cellphone emergencies",
    source: { label: "NSRI", href: "https://www.nsri.org.za/" },
    items: [
      { name: "NSRI emergency operations centre", value: "087 094 9774" },
      { name: "Any emergency from a cellphone", value: "112" },
    ],
  },
  {
    title: "Electricity faults",
    source: { label: "eThekwini Municipality", href: "https://www.durban.gov.za/page/electricity" },
    items: [
      { name: "Contact centre", value: "080 311 1111", note: "Toll free" },
      { name: "WhatsApp", value: "064 761 7930", whatsapp: true },
    ],
  },
  {
    title: "Water and sewerage faults",
    source: {
      label: "eThekwini Municipality",
      href: "https://www.durban.gov.za/page/water-and-sanitation-services",
    },
    items: [
      { name: "Call centre", value: "080 131 3013" },
      { name: "WhatsApp", value: "073 148 3477", whatsapp: true },
    ],
  },
  {
    title: "Ambulance, hospital, police station and animals",
    warning: "From a local listing. Not yet confirmed with the service.",
    source: { label: "Amanzimtoti Info", href: LOCAL },
    items: [
      { name: "Public ambulance", value: "10177" },
      { name: "Netcare 911", value: "082 911" },
      { name: "ER24", value: "084 124" },
      { name: "Netcare Kingsway Hospital", value: "031 904 7000" },
      { name: "Amanzimtoti police station", value: "031 913 1308" },
      { name: "SPCA Amanzimtoti", value: "031 904 2424" },
    ],
  },
];
