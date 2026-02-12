"use client";

import Image from "next/image";
import { useRef, useState } from "react";

interface ZoomModalProps {
  src: string;
  alt?: string;
  onClose: () => void;
}

export default function ZoomModal({
  src,
  alt,
  onClose,
}: ZoomModalProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  // Distance précédente entre deux doigts
  const lastDistanceRef = useRef<number | null>(null);

  /** ✅ Utilise React.Touch (et non DOM Touch) */
  function getDistance(
    t1: React.Touch,
    t2: React.Touch
  ): number {
    return Math.hypot(
      t2.clientX - t1.clientX,
      t2.clientY - t1.clientY
    );
  }

  function handleTouchMove(e: React.TouchEvent<HTMLDivElement>) {
    if (e.touches.length === 2) {
      const distance = getDistance(e.touches[0], e.touches[1]);

      if (lastDistanceRef.current !== null) {
        const delta = distance - lastDistanceRef.current;

        setScale((prev) =>
          Math.min(Math.max(1, prev + delta * 0.005), 4)
        );
      }

      lastDistanceRef.current = distance;
    }
  }

  function handleTouchEnd() {
    lastDistanceRef.current = null;
  }

  function handleDoubleClick() {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center">
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white text-3xl z-50"
      >
        ✕
      </button>

      <div
        ref={containerRef}
        className="relative w-full h-full flex items-center justify-center overflow-hidden"
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onDoubleClick={handleDoubleClick}
      >
        <Image
          src={src}
          alt={alt ?? "Product image"}
          fill
          priority
          className="object-contain select-none"
          style={{
            transform: `scale(${scale}) translate(${position.x}px, ${position.y}px)`,
            transition: "transform 0.05s ease-out",
          }}
        />
      </div>
    </div>
  );
}
