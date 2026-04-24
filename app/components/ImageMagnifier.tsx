"use client";

import { useState } from "react";
import Image from "next/image";

export default function ImageMagnifier({ src, alt }: { src: string; alt: string }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [showMagnifier, setShowMagnifier] = useState(false);
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setPosition({ x, y });
    setCursorPosition({ x: e.clientX - left, y: e.clientY - top });
  };

  return (
    <div
      className="relative aspect-square md:aspect-[4/5] bg-[#FCFCFA] w-full overflow-hidden cursor-none"
      onMouseEnter={() => setShowMagnifier(true)}
      onMouseLeave={() => setShowMagnifier(false)}
      onMouseMove={handleMouseMove}
    >
      <Image src={src} alt={alt} fill className="object-cover" priority />
      
      {showMagnifier && (
        <div
          className="hidden md:block absolute pointer-events-none rounded-full border border-gray-200 bg-white shadow-2xl overflow-hidden"
          style={{
            display: "block",
            width: "200px",
            height: "200px",
            top: `${cursorPosition.y - 100}px`,
            left: `${cursorPosition.x - 100}px`,
          }}
        >
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `url('${src}')`,
              backgroundPosition: `${position.x}% ${position.y}%`,
              backgroundSize: "400%", // Zoom level
              backgroundRepeat: "no-repeat",
            }}
          />
        </div>
      )}
    </div>
  );
}
