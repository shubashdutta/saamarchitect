"use client";

import { useEffect, useRef } from "react";
import type { MutableRefObject } from "react";

type StageSequenceCanvasProps = {
  images: string[];
  scrollProgressRef: MutableRefObject<number>;
};

function isImageReady(
  image: HTMLImageElement | undefined,
): image is HTMLImageElement {
  return Boolean(image?.complete && image.naturalWidth > 0);
}

function drawCover(
  context: CanvasRenderingContext2D,
  image: HTMLImageElement,
  width: number,
  height: number,
) {
  const scale = Math.max(
    width / image.naturalWidth,
    height / image.naturalHeight,
  );
  const drawWidth = image.naturalWidth * scale;
  const drawHeight = image.naturalHeight * scale;

  context.drawImage(
    image,
    (width - drawWidth) / 2,
    (height - drawHeight) / 2,
    drawWidth,
    drawHeight,
  );
}

function findNearestLoadedFrame(
  images: HTMLImageElement[],
  targetIndex: number,
): number {
  for (let distance = 0; distance < images.length; distance += 1) {
    const before = targetIndex - distance;
    const after = targetIndex + distance;

    if (before >= 0 && isImageReady(images[before])) return before;
    if (distance > 0 && after < images.length && isImageReady(images[after])) {
      return after;
    }
  }

  return -1;
}

export default function StageSequenceCanvas({
  images,
  scrollProgressRef,
}: StageSequenceCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context || images.length === 0) return;

    let pixelRatio = 1;
    let cssWidth = 0;
    let cssHeight = 0;
    let renderFrameId: number | null = null;
    const loadedImages: HTMLImageElement[] = [];

    const renderFrame = () => {
      if (cssWidth <= 0 || cssHeight <= 0) return;

      const progress = Math.min(Math.max(scrollProgressRef.current, 0), 1);
      const targetIndex = Math.round(progress * (images.length - 1));
      const imageIndex = findNearestLoadedFrame(loadedImages, targetIndex);
      if (imageIndex < 0) return;

      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      context.clearRect(0, 0, cssWidth, cssHeight);

      const image = loadedImages[imageIndex];
      if (isImageReady(image)) drawCover(context, image, cssWidth, cssHeight);
    };

    const requestRender = () => {
      if (renderFrameId !== null) return;
      renderFrameId = window.requestAnimationFrame(() => {
        renderFrameId = null;
        renderFrame();
      });
    };

    const resizeCanvas = () => {
      const bounds = canvas.getBoundingClientRect();
      const width = bounds.width;
      const height = bounds.height;
      if (width <= 0 || height <= 0) return;

      cssWidth = width;
      cssHeight = height;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

      const bitmapWidth = Math.round(cssWidth * pixelRatio);
      const bitmapHeight = Math.round(cssHeight * pixelRatio);
      if (canvas.width !== bitmapWidth || canvas.height !== bitmapHeight) {
        canvas.width = bitmapWidth;
        canvas.height = bitmapHeight;
      }

      requestRender();
    };

    images.forEach((source, index) => {
      const image = new Image();
      image.crossOrigin = "anonymous";
      image.decoding = "async";
      image.onload = requestRender;
      image.onerror = requestRender;
      image.src = source;
      loadedImages[index] = image;
    });

    resizeCanvas();
    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(resizeCanvas)
        : null;
    if (resizeObserver) {
      resizeObserver.observe(canvas.parentElement ?? canvas);
    }
    window.addEventListener("scroll", requestRender, { passive: true });
    window.addEventListener("resize", resizeCanvas);
    window.visualViewport?.addEventListener("resize", resizeCanvas);
    requestRender();

    return () => {
      if (renderFrameId !== null) {
        window.cancelAnimationFrame(renderFrameId);
      }
      resizeObserver?.disconnect();
      window.removeEventListener("scroll", requestRender);
      window.removeEventListener("resize", resizeCanvas);
      window.visualViewport?.removeEventListener("resize", resizeCanvas);
      loadedImages.forEach((image) => {
        image.onload = null;
        image.onerror = null;
      });
    };
  }, [images, scrollProgressRef]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 z-0 h-full w-full bg-[radial-gradient(ellipse_at_50%_42%,#353633_0%,#1D1E1F_54%,#0D0E10_100%)]"
      role="img"
      aria-label="Architectural construction frame sequence"
    />
  );
}
