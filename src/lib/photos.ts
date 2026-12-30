// Town photographs, kept in public/photos. A photo without a src shows a marked
// placeholder.
export interface TownPhoto {
  src?: string;
  alt: string;
  credit?: string;
}

const credit = "Photo: Juelz Visuelz";

export const PHOTOS: Record<string, TownPhoto> = {
  hero: {
    src: "/photos/beach-and-lagoon-aerial.jpg",
    alt: "Warner Beach from the air, with the tidal pool, the lagoon mouth and the beachfront",
    credit,
  },
  emergency: {
    src: "/photos/coastline-and-lagoon.jpg",
    alt: "The Warner Beach coastline with the lagoon and tidal pool",
    credit,
  },
  council: {
    src: "/photos/beachfront-from-sea.jpg",
    alt: "The Warner Beach beachfront and buildings seen from the sea",
    credit,
  },
  community: {
    src: "/photos/tidal-pool-close.jpg",
    alt: "People swimming in the Warner Beach tidal pool",
    credit,
  },
};
