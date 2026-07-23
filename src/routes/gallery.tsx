import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";

const modules = import.meta.glob<string>(
  "/src/assets/gallery/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}",
  { eager: true, import: "default" },
);

const images = Object.keys(modules)
  .sort()
  .map((path) => {
    const name = path.split("/").pop() ?? "Gallery image";
    return {
      src: modules[path],
      alt: name.replace(/\.[^.]+$/, "").replace(/[-_]/g, " "),
    };
  });

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — GRA Group of Companies" },
      {
        name: "description",
        content:
          "Photo gallery of GRA Group of Companies projects across solar energy, irrigation, precast, and land-development works.",
      },
      { property: "og:title", content: "Gallery — GRA Group of Companies" },
      {
        property: "og:description",
        content: "A look at our projects across energy, irrigation, and infrastructure.",
      },
      { property: "og:url", content: "/gallery" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = () => setActiveIndex(null);
  const showPrev = () =>
    setActiveIndex((i) => (i === null ? null : (i - 1 + images.length) % images.length));
  const showNext = () =>
    setActiveIndex((i) => (i === null ? null : (i + 1) % images.length));

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex]);

  return (
    <>
      <section className="bg-hero text-white">
        <div className="container-x pb-20 pt-36 md:pb-28 md:pt-40">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-yellow">
            Gallery
          </p>
          <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl md:text-6xl">
            Our work, <span className="text-gradient-flame">in pictures.</span>
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-white/80">
            A look at projects across solar energy, irrigation, precast infrastructure, and land
            development.
          </p>
        </div>
      </section>

      <section className="container-x py-20">
        {images.length === 0 ? (
          <p className="text-center text-muted-foreground">
            No images yet. Add photos to <code>src/assets/gallery/</code> to populate this page.
          </p>
        ) : (
          <div className="columns-2 gap-4 sm:columns-3 lg:columns-4">
            {images.map((img, i) => (
              <button
                key={img.src}
                onClick={() => setActiveIndex(i)}
                className="mb-4 block w-full overflow-hidden rounded-2xl border border-border bg-card transition hover:shadow-[var(--shadow-elegant)]"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full object-cover transition duration-300 hover:scale-105"
                />
              </button>
            ))}
          </div>
        )}
      </section>

      <Dialog open={activeIndex !== null} onOpenChange={(open) => !open && close()}>
        <DialogContent className="max-w-5xl border-none bg-transparent p-0 text-white shadow-none">
          {activeIndex !== null && (
            <div className="relative">
              <img
                src={images[activeIndex].src}
                alt={images[activeIndex].alt}
                className="max-h-[85vh] w-full rounded-xl object-contain"
              />
              <button
                onClick={showPrev}
                aria-label="Previous image"
                className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white hover:bg-black/80"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                onClick={showNext}
                aria-label="Next image"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white hover:bg-black/80"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
