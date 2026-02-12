"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import ZoomModal from "./zoomModal";

interface AmazonZoomImageProps {
  src: string;
  alt?: string;
  zoom: number;
  className?: string; // Optional className for styling
}

export default function AmazonZoomImage({ src, alt }: AmazonZoomImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [showLens, setShowLens] = useState(false);
  const [lensPos, setLensPos] = useState({ x: 0, y: 0 });
  const [bgPos, setBgPos] = useState({ x: 50, y: 50 });
  const [openModal, setOpenModal] = useState(false);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setLensPos({ x, y });
    setBgPos({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
    });
  }

  return (
    <>
      <div
        ref={containerRef}
        className="relative w-full max-w-[600px] aspect-square overflow-hidden rounded-lg border cursor-zoom-in"
        onMouseEnter={() => setShowLens(true)}
        onMouseLeave={() => setShowLens(false)}
        onMouseMove={handleMouseMove}
        onClick={() => setOpenModal(true)}
      >
        <Image
          src={src}
          alt={alt ?? "Product image"}
          fill
          sizes="(max-width: 768px) 100vw, 600px"
          className="object-cover"
          priority
        />

        {/* Loupe desktop */}
        {showLens && (
          <div
            className="pointer-events-none absolute w-40 h-40 rounded-full border-2 border-gray-300 shadow-lg hidden md:block"
            style={{
              left: lensPos.x - 80,
              top: lensPos.y - 80,
              backgroundImage: `url(${src})`,
              backgroundRepeat: "no-repeat",
              backgroundSize: "250%",
              backgroundPosition: `${bgPos.x}% ${bgPos.y}%`,
            }}
          />
        )}
      </div>

      {/* Modal mobile / fullscreen */}
      {openModal && (
        <ZoomModal
          src={src}
          alt={alt}
          onClose={() => setOpenModal(false)}
        />
      )}
    </>
  );
}
