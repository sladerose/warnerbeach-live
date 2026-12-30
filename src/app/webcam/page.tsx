import type { Metadata } from "next";
import { CamGrid } from "@/components/CamGrid";
import { Webcam } from "@/components/Webcam";
import { CAMS } from "@/lib/webcams";

export const metadata: Metadata = { title: "Webcams | Warner Beach" };

const CAPTION = "mt-2 text-sm text-muted";
const SOURCE = "inline-flex min-h-11 items-center font-bold text-ocean underline underline-offset-4";

export default function WebcamPage() {
  return (
    <main className="flex-1 bg-sand px-4 py-8 sm:px-8 sm:py-12">
      <h1 className="text-4xl font-bold tracking-tight text-ink">Webcams</h1>
      <p className="mt-1 text-muted">
        Surf cameras in KwaZulu-Natal. None of them shows Warner Beach yet.
      </p>

      <CamGrid>
        <li>
          <Webcam />
        </li>

        {CAMS.map((cam) => (
          <li key={cam.src}>
            <iframe
              src={cam.src}
              title={`Live camera: ${cam.name}`}
              loading="lazy"
              allow="autoplay; fullscreen"
              sandbox="allow-scripts allow-same-origin allow-presentation"
              referrerPolicy="strict-origin-when-cross-origin"
              className="aspect-video w-full rounded-2xl border border-line bg-sand-deep"
            />
            <p className={CAPTION}>
              <a href={cam.page} target="_blank" rel="noreferrer" className={SOURCE}>
                {cam.name}
              </a>
            </p>
          </li>
        ))}
      </CamGrid>
    </main>
  );
}
