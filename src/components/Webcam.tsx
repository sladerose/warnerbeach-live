// Placeholder until Warner Beach has its own cameras: this is the Scottburgh
// beach cam, as published by Keep Scottburgh Beautiful.
export function Webcam() {
  return (
    <figure>
      <iframe
        src="https://rtsp.me/embed/zidHa95b/"
        title="Live beach camera at Scottburgh"
        allow="autoplay; fullscreen"
        sandbox="allow-scripts allow-same-origin"
        className="aspect-video max-h-[70dvh] w-full rounded-xl border border-zinc-200 bg-zinc-200"
      />
      <figcaption className="mt-2 text-sm text-zinc-600">
        This is Scottburgh, not Warner Beach. It stands in until we have a local camera. Courtesy of{" "}
        <a
          href="https://keepscottburghbeautiful.co.za/beach-cam/"
          target="_blank"
          rel="noreferrer"
          className="font-medium text-blue-700 underline"
        >
          Keep Scottburgh Beautiful
        </a>
        .
      </figcaption>
    </figure>
  );
}
