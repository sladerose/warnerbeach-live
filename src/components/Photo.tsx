import Image from "next/image";
import type { TownPhoto } from "@/lib/photos";

// Fills its parent, which must be positioned and sized.
export function Photo({
  photo,
  sizes,
  preload,
}: {
  photo: TownPhoto;
  sizes: string;
  preload?: boolean;
}) {
  if (!photo.src) {
    return (
      <div className="absolute inset-0 bg-linear-to-b from-ocean-tint via-ocean to-sand-deep">
        <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-muted">
          Photo to come
        </span>
      </div>
    );
  }

  return (
    <>
      <Image src={photo.src} alt={photo.alt} fill sizes={sizes} preload={preload} className="object-cover" />
      {photo.credit && (
        <span className="absolute right-3 top-3 rounded-full bg-ink/70 px-3 py-1 text-xs text-white">
          {photo.credit}
        </span>
      )}
    </>
  );
}
