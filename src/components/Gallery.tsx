"use client";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Maximize2 } from "lucide-react";
import type { Work } from "@/lib/portfolio";

export function Gallery({ work }: { work: Work }) {
  const [index, setIndex] = useState(0);
  const [ref, api] = useEmblaCarousel({ loop: true });
  useEffect(() => {
    if (!api) return;
    const select = () => setIndex(api.selectedScrollSnap());
    api.on("select", select);
    return () => {
      api.off("select", select);
    };
  }, [api]);
  const slides = [[work.cover, work.kind], ...work.slides];
  const go = (step: number) =>
    api?.scrollTo(
      (index + step + slides.length) % slides.length,
      matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  return (
    <div
      className="gallery"
      role="group"
      aria-label={"Galería de " + work.title}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      }}
    >
      <div ref={ref} className="viewport">
        <div className="strip">
          {slides.map(([src, caption], i) => (
            <div
              className={"slide " + work.id}
              key={src}
              aria-hidden={index !== i}
            >
              <Image
                src={work.base + src}
                alt={src === work.cover ? work.alt : caption}
                fill
                sizes={
                  src === work.cover
                    ? "(max-width:800px) 150vw, 100vw"
                    : "(max-width:800px) 95vw, 58vw"
                }
                style={
                  src === work.cover
                    ? { objectFit: "cover", objectPosition: work.focus }
                    : { objectFit: "contain" }
                }
              />
            </div>
          ))}
        </div>
      </div>
      <div className="controls">
        <button aria-label="Imagen anterior" onClick={() => go(-1)}>
          <ArrowLeft />
        </button>
        <span aria-live="polite">
          {index + 1} / {slides.length} · {slides[index][1]}
        </span>
        <a
          href={work.base + slides[index][0]}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Abrir imagen completa"
        >
          <Maximize2 />
        </a>
        <button aria-label="Imagen siguiente" onClick={() => go(1)}>
          <ArrowRight />
        </button>
      </div>
    </div>
  );
}
