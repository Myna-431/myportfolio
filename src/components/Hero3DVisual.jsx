import { useEffect, useRef } from 'react';

/**
 * Interactive 3D wireframe icosahedron + orbital rings rendered on Canvas.
 * Responds to pointer position for real-time 3D rotation.
 */
export default function Hero3DVisual() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 460;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    // Golden ratio icosahedron vertices
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVerts = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
    ];

    const vertices = rawVerts.map(([x, y, z]) => {
      const len = Math.hypot(x, y, z);
      return [x / len, y / len, z / len];
    });

    const edges = [];
    for (let i = 0; i < vertices.length; i++) {
      for (let j = i + 1; j < vertices.length; j++) {
        const d = Math.hypot(
          vertices[i][0] - vertices[j][0],
          vertices[i][1] - vertices[j][1],
          vertices[i][2] - vertices[j][2]
        );
        if (d < 1.15) edges.push([i, j]);
      }
    }

    let angleX = 0.4;
    let angleY = 0.2;
    let targetVelX = 0.0035;
    let targetVelY = 0.0055;
    let frameId;

    const onPointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 0.018;
      const ny = (e.clientY / window.innerHeight - 0.5) * 0.018;
      targetVelY = 0.004 + nx;
      targetVelX = 0.0025 + ny;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const project = ([x, y, z], radius, cx, cy) => {
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);

      // Rotate Y then X
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      const perspective = 3.2 / (3.2 - z2);
      return {
        x: cx + x1 * radius * perspective,
        y: cy + y2 * radius * perspective,
        z: z2,
        scale: perspective,
      };
    };

    const render = () => {
      ctx.clearRect(0, 0, size, size);
      const cx = size / 2;
      const cy = size / 2;
      const radius = 172;

      if (!reducedMotion) {
        angleX += targetVelX;
        angleY += targetVelY;
      }

      const projected = vertices.map((v) => project(v, radius, cx, cy));

      // Draw edges with depth-based alpha
      edges.forEach(([a, b]) => {
        const p1 = projected[a];
        const p2 = projected[b];
        const avgZ = (p1.z + p2.z) * 0.5;
        const alpha = Math.max(0.08, Math.min(0.55, (avgZ + 1.2) * 0.26));

        const grad = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
        grad.addColorStop(0, `rgba(45, 212, 191, ${alpha})`);
        grad.addColorStop(1, `rgba(251, 191, 36, ${alpha * 0.85})`);

        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      });

      // Draw glowing vertices
      projected.forEach((p) => {
        const alpha = Math.max(0.2, Math.min(0.95, (p.z + 1.2) * 0.42));
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.6 * p.scale, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(45, 212, 191, ${alpha})`;
        ctx.fill();
      });

      if (!reducedMotion) {
        frameId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '100%',
        maxWidth: 460,
        height: 'auto',
        pointerEvents: 'none',
        zIndex: 0,
        opacity: 0.9,
      }}
    />
  );
}
