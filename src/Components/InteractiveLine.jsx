import { useEffect, useRef } from "react";

const InteractiveLine = () => {
  const svgRef = useRef(null);
  const pathRef = useRef(null);
  const mousePosRef = useRef({ x: -10000, y: -10000, active: false });

  const NUM_POINTS = 200;
  const LINE_WIDTH = 1000;
  const MAX_AMPLITUDE= 5; // Subtle gentle bump height
  const INFLUENCE_RADIUS = 120; // Tight localized horizontal bump radius
  const VERTICAL_THRESHOLD = 175; // Vertical proximity threshold around the line

  const pointsRef = useRef(
    Array.from({ length: NUM_POINTS + 1 }, (_, i) => ({
      x: (i / NUM_POINTS) * LINE_WIDTH,
      y: 0,
    }))
  );

  const buildPath = (points) => {
    if (points.length < 2) return "";

    let path = `M ${points[0].x} ${points[0].y}`;

    for (let i = 1; i < points.length - 2; i += 1) {
      const p0 = points[i - 1];
      const p1 = points[i];
      const p2 = points[i + 1];
      const p3 = points[i + 2];

      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.y + (p2.y - p0.y) / 6;
      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.y - (p3.y - p1.y) / 6;

      path += ` C ${cp1x} ${cp1y} ${cp2x} ${cp2y} ${p2.x} ${p2.y}`;
    }

    const last = points[points.length - 1];
    const secondLast = points[points.length - 2];
    const thirdLast = points[points.length - 3];
    const cp1x = secondLast.x + (last.x - thirdLast.x) / 6;
    const cp1y = secondLast.y + (last.y - thirdLast.y) / 6;
    path += ` C ${cp1x} ${cp1y} ${last.x} ${last.y} ${last.x} ${last.y}`;

    return path;
  };

  useEffect(() => {
    let animationId;

    const animate = () => {
      if (pathRef.current && svgRef.current) {
        const { x: mouseX, y: mouseY, active } = mousePosRef.current;
        const points = pointsRef.current;
        const withinVertical = active && Math.abs(mouseY) <= VERTICAL_THRESHOLD;
        const verticalFactor = withinVertical
          ? 1 - Math.abs(mouseY) / VERTICAL_THRESHOLD
          : 0;

        for (let i = 0; i < points.length; i += 1) {
          const p = points[i];
          let targetY = 0;

          if (withinVertical) {
            const dx = Math.abs(p.x - mouseX);
            if (dx < INFLUENCE_RADIUS) {
              const norm = dx / INFLUENCE_RADIUS;
              const bell = Math.pow(0.5 * (1 + Math.cos(Math.PI * norm)), 1.5);
              targetY = Math.max(
                -MAX_AMPLITUDE,
                Math.min(MAX_AMPLITUDE, mouseY * 0.45 * bell * verticalFactor)
              );
            }
          }

          p.y += (targetY - p.y) * 0.16;
          if (Math.abs(p.y) < 0.01 && targetY === 0) {
            p.y = 0;
          }
        }

        pathRef.current.setAttribute("d", buildPath(points));
      }

      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, []);

  const updatePointerPos = (clientX, clientY) => {
    if (!svgRef.current) return;
    const svgPoint = svgRef.current.createSVGPoint();
    svgPoint.x = clientX;
    svgPoint.y = clientY;

    const ctm = svgRef.current.getScreenCTM();
    if (ctm) {
      const transformed = svgPoint.matrixTransform(ctm.inverse());
      mousePosRef.current = {
        x: transformed.x,
        y: transformed.y,
        active: true,
      };
    }
  };

  const handleMouseMove = (e) => {
    updatePointerPos(e.clientX, e.clientY);
  };

  const handleTouchMove = (e) => {
    if (e.touches && e.touches[0]) {
      updatePointerPos(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handlePointerLeave = () => {
    mousePosRef.current = { x: -10000, y: -10000, active: false };
  };

  return (
    <div
      className="absolute top-1/2 left-0 -translate-y-1/2 w-full z-10"
      onMouseMove={handleMouseMove}
      onMouseLeave={handlePointerLeave}
      onTouchMove={handleTouchMove}
      onTouchEnd={handlePointerLeave}
    >
      <svg
        ref={svgRef}
        viewBox={`0 -${MAX_AMPLITUDE * 2.5} ${LINE_WIDTH} ${MAX_AMPLITUDE * 5}`}
        preserveAspectRatio="none"
        className="w-full h-[140px] md:h-[180px]"
      >
        <path
          ref={pathRef}
          d={buildPath(pointsRef.current)}
          stroke="#ffedd5"
          strokeOpacity="0.45"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

export default InteractiveLine;
