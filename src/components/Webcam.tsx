// Placeholder until Warner Beach has its own cameras: this is the Scottburgh
// beach cam, as published by Keep Scottburgh Beautiful.
export function Webcam() {
  return (
    <figure>
      <iframe
        src="https://rtsp.me/embed/zidHa95b/"
        title="Live beach camera at Scottburgh"
        allow="autoplay; fullscreen"
        loading="lazy"
        sandbox="allow-scripts allow-same-origin"
        className="aspect-video max-h-[70dvh] w-full rounded-2xl border border-line bg-sand-deep"
      />
      <figcaption className="mt-2 text-sm text-muted">
        This is Scottburgh, not Warner Beach. It stands in until we have a local camera. Courtesy of{" "}
        <a
          href="https://keepscottburghbeautiful.co.za/beach-cam/"
          target="_blank"
          rel="noreferrer"
          className="font-medium text-ocean underline"
        >
          Keep Scottburgh Beautiful
        </a>
        .
      </figcaption>
    </figure>
  );
}
