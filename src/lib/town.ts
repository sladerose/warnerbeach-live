// Town information shown on the home page. Edited here until editor sign-in exists.

// Urgent notices, newest first. The alert banner stays hidden while this is empty.
export const URGENT_ALERTS: string[] = [];

// Sections of the town square.
export const PLANNED_SECTIONS = [
  {
    slug: "emergency",
    navLabel: "Emergency",
    title: "Emergency and utilities",
    summary: "Police, ambulance, sea rescue, security, water and electricity faults.",
  },
  {
    slug: "council",
    navLabel: "Council",
    title: "Council and notices",
    summary: "Municipal notices, outages, the ward councillor and fault reporting.",
  },
  {
    slug: "community",
    navLabel: "Community",
    title: "Community life",
    summary: "Events, clubs, schools, sport, beaches and tides.",
  },
];
