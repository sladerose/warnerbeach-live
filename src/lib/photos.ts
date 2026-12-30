// Town photographs. Add a file to public/photos, then set its src here, for
// example "/photos/hero.jpg". A photo without a src shows a marked placeholder.
export interface TownPhoto {
  src?: string;
  alt: string;
  credit?: string;
}

export const PHOTOS: Record<string, TownPhoto> = {
  hero: { alt: "A wide view of Warner Beach" },
  emergency: { alt: "Warner Beach lifesavers or the beach tower" },
  council: { alt: "A street or public building in Warner Beach" },
  businesses: { alt: "A local shop or market in Warner Beach" },
  community: { alt: "People of Warner Beach at a local gathering" },
};
