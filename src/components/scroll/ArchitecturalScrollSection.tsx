"use client";

import { useEffect, useRef, useState } from "react";
import StageSequenceCanvas from "@/components/canvas/StageSequenceCanvas";
import styles from "./ArchitecturalScrollSection.module.css";

const STAGES = [
  {
    title: "Bare Ground",
    subtitle: "Ground set into the hillside.",
    image: "Golden Hour Foundation Plot.png",
  },
  {
    title: "Foundations & Rising Walls",
    subtitle: "Walls take shape at dusk.",
    image: "Hillside House Under Construction at Sunset.png",
  },
  {
    title: "Structure, Glass & Cedar",
    subtitle: "Cedar, glass, and structure.",
    image: "Luminous Modern Hillside Villa at Sunset.png",
  },
  {
    title: "Completed Home",
    subtitle: "A warm, finished retreat.",
    image: "Modern Forest Villa at Golden Hour.png",
  },
] as const;

const FRAME_FILENAMES = Array.from(
  { length: 81 },
  (_, index) => `HomeSection_${String(index).padStart(3, "0")}.webp`,
);

const FRAME_IMAGES = FRAME_FILENAMES.map(
  (filename) => `/frames/HomeSection_000/${encodeURIComponent(filename)}`,
);
const STAGE_IMAGES = STAGES.map(
  ({ image }) => `/stages/${encodeURIComponent(image)}`,
);
const HERO_IMAGES = FRAME_IMAGES.length > 0 ? FRAME_IMAGES : STAGE_IMAGES;

function getScrollProgress(section: HTMLElement | null) {
  if (!section) return 0;

  const viewportHeight =
    window.visualViewport?.height ||
    document.documentElement.clientHeight ||
    window.innerHeight;
  const scrollDistance = Math.max(section.offsetHeight - viewportHeight, 0);
  const scrollPosition = Math.min(
    Math.max(-section.getBoundingClientRect().top, 0),
    scrollDistance,
  );

  return scrollDistance > 0 ? scrollPosition / scrollDistance : 0;
}

export default function ArchitecturalScrollSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    let updateFrame: number | null = null;

    const updateScrollProgress = () => {
      updateFrame = null;
      const progress = getScrollProgress(sectionRef.current);
      scrollProgressRef.current = progress;

      const stageIndex = Math.min(
        STAGES.length - 1,
        Math.floor(progress * STAGES.length),
      );
      setActiveStage((currentStage) =>
        currentStage === stageIndex ? currentStage : stageIndex,
      );

      if (captionRef.current) {
        const offset = (0.5 - progress) * 12;
        captionRef.current.style.transform = `translate3d(0, ${offset}px, 0)`;
      }
    };

    const scheduleScrollProgress = () => {
      if (updateFrame !== null) return;
      updateFrame = window.requestAnimationFrame(updateScrollProgress);
    };

    const section = sectionRef.current;
    const resizeObserver =
      section && typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(scheduleScrollProgress)
        : null;
    if (section) resizeObserver?.observe(section);

    scheduleScrollProgress();
    window.addEventListener("scroll", scheduleScrollProgress, {
      passive: true,
    });
    window.addEventListener("resize", scheduleScrollProgress);
    window.visualViewport?.addEventListener("resize", scheduleScrollProgress);

    return () => {
      if (updateFrame !== null) window.cancelAnimationFrame(updateFrame);
      resizeObserver?.disconnect();
      window.removeEventListener("scroll", scheduleScrollProgress);
      window.removeEventListener("resize", scheduleScrollProgress);
      window.visualViewport?.removeEventListener(
        "resize",
        scheduleScrollProgress,
      );
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`relative bg-[#0D0E10] ${styles.scrollSection}`}
      aria-label="The making of a home"
    >
      <div className={`sticky top-0 w-full overflow-hidden ${styles.viewport}`}>
        <StageSequenceCanvas
          images={HERO_IMAGES}
          scrollProgressRef={scrollProgressRef}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-48 bg-gradient-to-b from-black/65 via-black/20 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 z-10 h-64 w-full max-w-[42rem] bg-gradient-to-tr from-black/50 via-black/15 to-transparent"
        />

        <div
          ref={captionRef}
          className="absolute bottom-10 left-6 z-20 max-w-2xl will-change-transform sm:bottom-12 sm:left-12"
        >
          <section
            key={activeStage}
            className={styles.caption}
            aria-live="polite"
            aria-atomic="true"
          >
            <h1 className="font-serif text-2xl font-light tracking-wide text-[#F5F4F0] sm:text-4xl">
              {STAGES[activeStage].title}
            </h1>
            <p className="mt-2 text-sm text-[#F5F4F0]/80 sm:text-base">
              {STAGES[activeStage].subtitle}
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
