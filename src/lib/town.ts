// Town information shown on the home page. Edited here until editor sign-in exists.

// Urgent notices, newest first. The alert banner stays hidden while this is empty.
export const URGENT_ALERTS: string[] = [];

// Sections of the town square that are planned but not yet published.
export const PLANNED_SECTIONS = [
  {
    slug: "emergency",
    navLabel: "Emergency",
    published: true,
    title: "Emergency and utilities",
    summary: "Police, ambulance, sea rescue, security, water and electricity faults.",
  },
  {
    slug: "council",
    navLabel: "Council",
    published: true,
    title: "Council and notices",
    summary: "Municipal notices, outages, the ward councillor and fault reporting.",
  },
  {
    slug: "businesses",
    navLabel: "Businesses",
    published: false,
    title: "Business directory",
    summary: "Shops, food, trades and services.",
  },
  {
    slug: "community",
    navLabel: "Community",
    published: true,
    title: "Community life",
    summary: "Events, clubs, churches, schools, sport, beaches and tides.",
  },
];
