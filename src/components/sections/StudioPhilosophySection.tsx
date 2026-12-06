"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./StudioPhilosophySection.module.css";

type StudioParallaxSlide = {
  src: string;
  alt: string;
  locationLabel: string;
};

const STUDIO_PARALLAX_SLIDES: readonly StudioParallaxSlide[] = [
  {
    src: `/image/${encodeURIComponent("Neighborhood Construction Market Street.png")}`,
    alt: "A new residence under construction along a neighborhood market street",
    locationLabel: "Janakpurdham, Nepal",
  },
  {
    src: `/image/${encodeURIComponent("Sunlit Brick House Under Construction.png")}`,
    alt: "Sunlight falling across a brick house under construction",
    locationLabel: "Janakpurdham, Nepal",
  },
  {
    src: `/image/${encodeURIComponent("Urban Construction Between Neighboring Buildings.png")}`,
    alt: "A home rising between neighboring urban buildings",
    locationLabel: "Janakpurdham, Nepal",
  },
  {
    src: `/image/${encodeURIComponent("Urban Construction Between Neighboring Shops.png")}`,
    alt: "A residential construction site framed by neighborhood shops",
    locationLabel: "Janakpurdham, Nepal",
  },
];

function clamp(value: number, minimum: number, maximum: number) {
  return Math.min(Math.max(value, minimum), maximum);
}

export default function StudioPhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const slideRefs = useRef<Array<HTMLDivElement | null>>([]);
  const failedSlidesRef = useRef(new Set<number>());
  const progressRef = useRef(0);
  const activeSlideRef = useRef(0);
  const [activeSlide, setActiveSlide] = useState(0);

  const renderProgress = useCallback((progress: number) => {
    const position =
      clamp(progress, 0, 1) * (STUDIO_PARALLAX_SLIDES.length - 1);
    const availableSlides = STUDIO_PARALLAX_SLIDES.map(
      (_, index) => index,
    ).filter((index) => !failedSlidesRef.current.has(index));

    let fromIndex = -1;
    let toIndex = -1;

    for (const index of availableSlides) {
      if (index <= position) fromIndex = index;
      if (index >= position) {
        toIndex = index;
        break;
      }
    }

    if (fromIndex < 0) fromIndex = toIndex;
    if (toIndex < 0) toIndex = fromIndex;
    if (fromIndex < 0 || toIndex < 0) return;

    const blend =
      fromIndex === toIndex
        ? 0
        : clamp((position - fromIndex) / (toIndex - fromIndex), 0, 1);
    const nearestIndex = blend < 0.5 ? fromIndex : toIndex;

    if (activeSlideRef.current !== nearestIndex) {
      activeSlideRef.current = nearestIndex;
      setActiveSlide(nearestIndex);
    }

    slideRefs.current.forEach((slide, index) => {
      if (!slide) return;

      let opacity = 0;
      if (index === fromIndex) opacity = 1 - blend;
      if (index === toIndex) opacity = blend;
      if (fromIndex === toIndex && index === fromIndex) opacity = 1;

      const offsetY = (index - position) * 18;
      const scale = 1.035 - opacity * 0.035;
      slide.style.opacity = String(opacity);
      slide.style.transform = `translate3d(0, ${offsetY}px, 0) scale(${scale})`;
    });
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let scrollFrame = 0;
    let isObserving = false;

    const updateProgress = () => {
      const scrollDistance = Math.max(
        section.offsetHeight - window.innerHeight,
        0,
      );
      const scrollPosition = clamp(
        -section.getBoundingClientRect().top,
        0,
        scrollDistance,
      );
      const progress = scrollDistance > 0 ? scrollPosition / scrollDistance : 0;

      progressRef.current = progress;
      renderProgress(progress);
    };

    const onScroll = () => {
      if (scrollFrame) return;
      scrollFrame = window.requestAnimationFrame(() => {
        scrollFrame = 0;
        updateProgress();
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isObserving) {
          isObserving = true;
          updateProgress();
          window.addEventListener("scroll", onScroll, { passive: true });
          window.addEventListener("resize", onScroll);
        } else if (!entry.isIntersecting && isObserving) {
          isObserving = false;
          window.removeEventListener("scroll", onScroll);
          window.removeEventListener("resize", onScroll);
          if (scrollFrame) {
            window.cancelAnimationFrame(scrollFrame);
            scrollFrame = 0;
          }
        }
      },
      { rootMargin: "100px 0px" },
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
    };
  }, [renderProgress]);

  const handleImageError = (index: number) => {
    failedSlidesRef.current.add(index);
    renderProgress(progressRef.current);
  };

  return (
    <section
      ref={sectionRef}
      id="studio"
      className="relative h-[400vh] bg-[#0D0E10] text-[#F5F4F0]"
      aria-label="Studio architectural projects"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          {STUDIO_PARALLAX_SLIDES.map((slide, index) => (
            <div
              key={slide.src}
              ref={(element) => {
                slideRefs.current[index] = element;
              }}
              className="absolute inset-0 will-change-transform"
              style={{
                opacity: index === 0 ? 1 : 0,
                transform: "translate3d(0, 0, 0) scale(1.035)",
              }}
              aria-hidden={index !== activeSlide}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                sizes="100vw"
                loading="eager"
                className="object-cover"
                onError={() => handleImageError(index)}
              />
            </div>
          ))}
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-64 w-full max-w-2xl bg-gradient-to-tr from-[#0D0E10]/55 via-[#0D0E10]/20 to-transparent"
        />

        <div
          key={activeSlide}
          className={`${styles.caption} absolute bottom-24 left-8 z-10 sm:bottom-28 sm:left-14`}
          aria-live="polite"
          aria-atomic="true"
        >
          <p className="text-xs font-light uppercase tracking-[0.2em] text-[#C8A97E]">
            HAPPY CLIENT
          </p>
          <p className="mt-1 text-sm font-light tracking-wide text-[#F5F4F0]">
            {STUDIO_PARALLAX_SLIDES[activeSlide].locationLabel}
          </p>
        </div>

        <a
          href="#project-inquiry"
          className="group absolute right-8 top-8 z-10 inline-flex items-center gap-2 text-xs font-light tracking-wide text-[#F5F4F0] drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)] transition-colors hover:text-[#C8A97E] sm:right-14 sm:top-12"
        >
          Share Requirement
          <span
            aria-hidden="true"
            className="text-[#C8A97E] transition-transform group-hover:translate-x-1"
          >
            {"->"}
          </span>
        </a>
      </div>
    </section>
  );
}
