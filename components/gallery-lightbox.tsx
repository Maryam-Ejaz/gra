"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { AlbumPhoto } from "./album-card";

interface GalleryLightboxProps {
  items: AlbumPhoto[];
  index: number;
  showThumbnails?: boolean;
  onClose: () => void;
  onChangeIndex: (newIndex: number) => void;
}

const SLIDE_DURATION_MS = 280;

export default function GalleryLightbox({
  items,
  index,
  showThumbnails = false,
  onClose,
  onChangeIndex,
}: GalleryLightboxProps) {
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isSnappingBack, setIsSnappingBack] = useState(false);
  // -1 = sliding left to next image, 1 = sliding right to prev image, 0 = idle
  const [slideDirection, setSlideDirection] = useState<-1 | 0 | 1>(0);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const touchStartTimeRef = useRef<number>(0);
  const isHorizontalSwipeRef = useRef<boolean | null>(null);
  const animTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const snapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const total = items.length;
  const prevIndex = index === 0 ? total - 1 : index - 1;
  const nextIndex = index === total - 1 ? 0 : index + 1;

  const clearTimers = useCallback(() => {
    if (animTimerRef.current) {
      clearTimeout(animTimerRef.current);
      animTimerRef.current = null;
    }
    if (snapTimerRef.current) {
      clearTimeout(snapTimerRef.current);
      snapTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
      clearTimers();
    };
  }, [clearTimers]);

  const animateTo = useCallback(
    (direction: -1 | 1) => {
      if (total <= 1 || slideDirection !== 0) return;
      clearTimers();
      setIsDragging(false);
      setIsSnappingBack(false);
      setDragX(0);
      setSlideDirection(direction);

      const targetIndex = direction === -1 ? nextIndex : prevIndex;
      animTimerRef.current = setTimeout(() => {
        onChangeIndex(targetIndex);
        setSlideDirection(0);
        setDragX(0);
      }, SLIDE_DURATION_MS);
    },
    [total, slideDirection, nextIndex, prevIndex, onChangeIndex, clearTimers]
  );

  const handleNext = useCallback(() => animateTo(-1), [animateTo]);
  const handlePrev = useCallback(() => animateTo(1), [animateTo]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, handleNext, handlePrev]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (total <= 1 || slideDirection !== 0) return;
    clearTimers();
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
    touchStartTimeRef.current = Date.now();
    isHorizontalSwipeRef.current = null;
    setIsSnappingBack(false);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (
      touchStartXRef.current === null ||
      touchStartYRef.current === null ||
      slideDirection !== 0
    ) {
      return;
    }

    const dx = e.touches[0].clientX - touchStartXRef.current;
    const dy = e.touches[0].clientY - touchStartYRef.current;

    if (isHorizontalSwipeRef.current === null) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      isHorizontalSwipeRef.current = Math.abs(dx) >= Math.abs(dy);
    }

    if (!isHorizontalSwipeRef.current) return;

    setIsDragging(true);
    setDragX(dx);
  };

  const handleTouchEnd = () => {
    if (touchStartXRef.current === null) return;

    const dx = dragX;
    const elapsed = Math.max(1, Date.now() - touchStartTimeRef.current);
    const velocity = Math.abs(dx) / elapsed;
    const wasHorizontal = isHorizontalSwipeRef.current;

    touchStartXRef.current = null;
    touchStartYRef.current = null;
    isHorizontalSwipeRef.current = null;
    setIsDragging(false);

    if (!wasHorizontal || slideDirection !== 0) {
      setDragX(0);
      return;
    }

    const stageWidth = stageRef.current?.clientWidth || 320;
    const passedDistance = Math.abs(dx) > Math.min(80, stageWidth * 0.2);
    const passedVelocity = Math.abs(dx) > 25 && velocity > 0.35;

    if (passedDistance || passedVelocity) {
      // Swipe right-to-left (dx < 0) -> next image; left-to-right (dx > 0) -> previous image
      animateTo(dx < 0 ? -1 : 1);
    } else {
      setIsSnappingBack(true);
      setDragX(0);
      snapTimerRef.current = setTimeout(() => {
        setIsSnappingBack(false);
      }, 250);
    }
  };

  let trackTransform = "translate3d(0px, 0, 0)";
  let trackTransition = "none";

  if (slideDirection === -1) {
    trackTransform = "translate3d(-100%, 0, 0)";
    trackTransition = `transform ${SLIDE_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`;
  } else if (slideDirection === 1) {
    trackTransform = "translate3d(100%, 0, 0)";
    trackTransition = `transform ${SLIDE_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`;
  } else if (isDragging) {
    trackTransform = `translate3d(${dragX}px, 0, 0)`;
    trackTransition = "none";
  } else if (isSnappingBack) {
    trackTransform = "translate3d(0px, 0, 0)";
    trackTransition = "transform 250ms cubic-bezier(0.22, 1, 0.36, 1)";
  }

  return (
    <div
      className="fixed inset-0 bg-black/90 z-50 flex flex-col items-center justify-between py-4 select-none"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div className="w-full flex items-center justify-between px-4 z-20">
        <div className="text-white/80 text-sm font-medium bg-black/50 px-3 py-1.5 rounded-full">
          {index + 1} / {total}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="text-white hover:text-[#00E083] transition-colors p-1"
        >
          <X size={32} />
        </button>
      </div>

      {/* Swipeable Image Stage */}
      <div
        ref={stageRef}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        className="relative w-full flex-1 overflow-hidden touch-none flex items-center justify-center my-2"
      >
        {/* Sliding 3-pane Track */}
        <div
          className="relative w-full h-full"
          style={{
            transform: trackTransform,
            transition: trackTransition,
            willChange: "transform",
          }}
        >
          {total > 1 && (
            <div
              className="absolute inset-y-0 w-full flex items-center justify-center px-3 sm:px-16"
              style={{ left: "-100%" }}
            >
              <img
                src={items[prevIndex].url}
                alt={items[prevIndex].title}
                draggable={false}
                onClick={(e) => e.stopPropagation()}
                className="max-h-[75vh] max-w-[92vw] sm:max-w-[82vw] object-contain rounded-lg pointer-events-auto"
              />
            </div>
          )}

          <div
            className="absolute inset-y-0 w-full flex items-center justify-center px-3 sm:px-16"
            style={{ left: "0%" }}
          >
            <img
              src={items[index].url}
              alt={items[index].title}
              draggable={false}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[75vh] max-w-[92vw] sm:max-w-[82vw] object-contain rounded-lg pointer-events-auto"
            />
          </div>

          {total > 1 && (
            <div
              className="absolute inset-y-0 w-full flex items-center justify-center px-3 sm:px-16"
              style={{ left: "100%" }}
            >
              <img
                src={items[nextIndex].url}
                alt={items[nextIndex].title}
                draggable={false}
                onClick={(e) => e.stopPropagation()}
                className="max-h-[75vh] max-w-[92vw] sm:max-w-[82vw] object-contain rounded-lg pointer-events-auto"
              />
            </div>
          )}
        </div>

        {/* Desktop / Tap Navigation Arrows */}
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              aria-label="Previous image"
              className="hidden sm:flex absolute left-4 z-20 text-white hover:text-[#00E083] transition-colors bg-black/40 hover:bg-black/60 rounded-full p-2"
            >
              <ChevronLeft size={36} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              aria-label="Next image"
              className="hidden sm:flex absolute right-4 z-20 text-white hover:text-[#00E083] transition-colors bg-black/40 hover:bg-black/60 rounded-full p-2"
            >
              <ChevronRight size={36} />
            </button>
          </>
        )}
      </div>

      {/* Bottom Thumbnail Strip (albums) or Mobile Swipe Hint */}
      {showThumbnails && total > 1 ? (
        <div
          onClick={(e) => e.stopPropagation()}
          className="z-20 flex items-center gap-2 overflow-x-auto max-w-[92vw] py-2 px-3 bg-black/60 rounded-xl"
        >
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                if (slideDirection === 0) onChangeIndex(idx);
              }}
              className={`relative flex-shrink-0 w-14 h-14 rounded-lg overflow-hidden border-2 transition-all ${
                idx === index
                  ? "border-[#00E083] scale-105"
                  : "border-transparent opacity-60 hover:opacity-100"
              }`}
            >
              <img
                src={item.url}
                alt={item.title}
                draggable={false}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      ) : (
        total > 1 && (
          <div className="sm:hidden text-white/50 text-xs pb-1">
            Swipe left or right to browse
          </div>
        )
      )}
    </div>
  );
}
