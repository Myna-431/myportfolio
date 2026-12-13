import { useRef, useState } from 'react';

/**
 * Interactive 3D tilt container that tracks pointer position
 * and applies smooth perspective rotation + specular glare.
 */
export default function Tilt3D({
  children,
  className = '',
  intensity = 10,
  scale = 1.015,
  style = {},
}) {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState(
    'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
  );
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e) => {
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
      return;
    }
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * (intensity * 2);
    const rotateX = (0.5 - py) * (intensity * 2);

    setTransform(
      `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(
        2
      )}deg) scale3d(${scale}, ${scale}, ${scale})`
    );
    setGlare({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transformStyle: 'preserve-3d',
        transition: glare.opacity
          ? 'transform 0.14s cubic-bezier(0.03, 0.98, 0.52, 0.99)'
          : 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
        position: 'relative',
        ...style,
      }}
    >
      {children}
      <div
        aria-hidden="true"
        style={{
          pointerEvents: 'none',
          position: 'absolute',
          inset: 0,
          borderRadius: 'inherit',
          opacity: glare.opacity,
          transition: 'opacity 0.35s ease',
          background: `radial-gradient(circle 280px at ${glare.x}% ${glare.y}%, rgba(45, 212, 191, 0.13), rgba(251, 191, 36, 0.05) 45%, transparent 75%)`,
          zIndex: 3,
        }}
      />
    </div>
  );
}
