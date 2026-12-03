import { ArrowUpRight, MessageCircle } from "lucide-react";
import { contacts, designPage, designVideos, designWork } from "../content";
import { useDocumentTitle } from "../lib/useDocumentTitle";

/**
 * The design side of the work: brand, print, social, video and 3D from the studio
 * (designbyrich). A plain grid rather than the animated cards elsewhere, so the
 * artwork itself does the talking. Videos only download when a visitor presses play
 * (preload="none"), which matters on mobile data.
 */
export function Design() {
  useDocumentTitle("design");

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <header className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-yellow">{designPage.eyebrow}</p>
        <h1 className="mt-2 text-4xl font-black uppercase text-silver sm:text-6xl">{designPage.headline}</h1>
        <p className="mt-5 text-base text-mist/80">{designPage.intro}</p>
        <a
          href={contacts.studio.url}
          className="mt-8 inline-flex min-h-11 flex-shrink-0 items-center gap-2 rounded-full bg-yellow px-6 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
        >
          {designPage.studioButton}
          <ArrowUpRight size={16} aria-hidden />
        </a>
      </header>

      <section aria-labelledby="design-work" className="mt-16">
        <h2 id="design-work" className="text-2xl font-bold uppercase text-silver sm:text-3xl">
          {designPage.workTitle}
        </h2>
        <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {designWork.map((piece) => (
            <li
              key={piece.title}
              className={`overflow-hidden rounded-2xl border border-border bg-surface ${
                piece.wide ? "sm:col-span-2 lg:col-span-4" : ""
              }`}
            >
              <div className={`relative bg-surface-2 ${piece.wide ? "" : "aspect-[4/5]"}`}>
                <img
                  src={piece.image}
                  width={piece.width}
                  height={piece.height}
                  alt={piece.alt}
                  loading="lazy"
                  className={`h-full w-full ${piece.wide ? "object-cover" : "object-contain p-4"}`}
                />
                {piece.concept && (
                  <span className="absolute left-3 top-3 rounded-full bg-ink/85 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-yellow">
                    {designPage.conceptLabel}
                  </span>
                )}
              </div>
              <div className="p-5">
                <p className="text-xs uppercase tracking-wide text-mist/60">{piece.kind}</p>
                <h3 className="mt-1 text-lg font-semibold text-mist">{piece.title}</h3>
                <p className="mt-2 text-sm text-mist/75">{piece.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="design-videos" className="mt-20">
        <h2 id="design-videos" className="text-2xl font-bold uppercase text-silver sm:text-3xl">
          {designPage.videosTitle}
        </h2>
        <p className="mt-3 max-w-xl text-sm text-mist/75">{designPage.videosIntro}</p>
        <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {designVideos.map((video) => {
            const landscape = video.width > video.height;
            return (
              <li
                key={video.src}
                className={`overflow-hidden rounded-2xl border border-border bg-surface ${landscape ? "sm:col-span-3" : ""}`}
              >
                <video
                  src={video.src}
                  poster={video.poster}
                  width={video.width}
                  height={video.height}
                  controls
                  playsInline
                  preload="none"
                  className={`w-full bg-ink ${landscape ? "aspect-video" : "aspect-[9/16]"}`}
                />
                <div className="p-5">
                  <h3 className="text-base font-semibold text-mist">{video.title}</h3>
                  <p className="mt-1 text-xs uppercase tracking-wide text-mist/60">{video.kind}</p>
                  {video.description && <p className="mt-2 text-sm text-mist/75">{video.description}</p>}
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="glass-panel mt-20 rounded-2xl p-8 text-center sm:p-12">
        <h2 className="text-2xl font-bold uppercase text-silver sm:text-3xl">{designPage.ctaTitle}</h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-mist/80">{designPage.ctaText}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={designPage.ctaWhatsApp}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-11 flex-shrink-0 items-center gap-2 rounded-full bg-yellow px-6 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
          >
            <MessageCircle size={16} aria-hidden />
            {designPage.ctaWhatsAppLabel}
          </a>
          <a
            href={contacts.instagram}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-11 flex-shrink-0 items-center gap-2 rounded-full border border-yellow px-6 text-sm font-semibold text-yellow transition-colors hover:bg-yellow hover:text-ink"
          >
            {designPage.ctaInstagramLabel}
          </a>
        </div>
      </section>
    </div>
  );
}
