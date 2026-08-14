/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";

export default function ImageMagnifier({
  src = "",
  alt = "Magnified image",
  width = "100%",
  height = "auto",
  magnifierHeight = 200,
  magnifierWidth = 200,
  zoomLevel = 2.5,
}: {
  src?: string;
  alt?: string;
  width?: string;
  height?: string;
  magnifierHeight?: number;
  magnifierWidth?: number;
  zoomLevel?: number;
}) {
  // Track cursor position inside the image
  const [[x, y], setXY] = useState([0, 0]);
  // Track natural dimensions of the rendered image
  const [[imgWidth, imgHeight], setSize] = useState([0, 0]);
  // Track visibility of the magnifier lens
  const [showMagnifier, setShowMagnifier] = useState(false);

  const handleMouseEnter = (e: any) => {
    const element = e.currentTarget;
    const { width, height } = element.getBoundingClientRect();
    setSize([width, height]);
    setShowMagnifier(true);
  };

  const handleMouseMove = (e: any) => {
    const element = e.currentTarget;
    const { top, left } = element.getBoundingClientRect();

    // Calculate cursor position relative to the image boundaries
    const x = e.clientX - left;
    const y = e.clientY - top;

    setXY([x, y]);
  };

  return (
    <div
      style={{
        position: "relative",
        height: height,
        width: width,
        display: "inline-block",
      }}
    >
      <img
        src={src}
        alt={alt}
        style={{ height: height, width: width, display: "block" }}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setShowMagnifier(false)}
      />

      {showMagnifier && (
        <div
          style={{
            display: "block",
            position: "absolute",
            pointerEvents: "none", // Prevents the lens from blocking mouse events
            height: `${magnifierHeight}px`,
            width: `${magnifierWidth}px`,
            // Center the lens on the cursor
            top: `${y - magnifierHeight / 2}px`,
            left: `${x - magnifierWidth / 2}px`,
            borderRadius: "50%",
            border: "2px solid #e5e7eb",
            backgroundColor: "white",
            backgroundImage: `url('${src}')`,
            backgroundRepeat: "no-repeat",
            // Scale background image size up by the zoom level
            backgroundSize: `${imgWidth * zoomLevel}px ${imgHeight * zoomLevel}px`,
            // Shift background position based on coordinates and offset logic
            backgroundPositionX: `${-x * zoomLevel + magnifierWidth / 2}px`,
            backgroundPositionY: `${-y * zoomLevel + magnifierHeight / 2}px`,
            boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
          }}
        />
      )}
    </div>
  );
}
