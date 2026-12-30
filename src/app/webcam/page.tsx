import type { Metadata } from "next";
import { CamGrid } from "@/components/CamGrid";
import { Webcam } from "@/components/Webcam";
import { CAMS } from "@/lib/webcams";

export const metadata: Metadata = { title: "Webcams | Warner Beach" };

const CAPTION = "mt-2 text-sm text-zinc-600";
const SOURCE = "font-medium text-blue-700 underline";

export default function WebcamPage() {
  return (
    <main className="flex-1 bg-zinc-50 px-4 py-8 sm:px-8 sm:py-12">
      <h1 className="text-3xl font-semibold tracking-tight text-zinc-900">Webcams</h1>
      <p className="mt-1 text-zinc-600">
        Beach cameras along the coast. None of them shows Warner Beach yet.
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
              className="aspect-video w-full rounded-xl border border-zinc-200 bg-zinc-200"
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
