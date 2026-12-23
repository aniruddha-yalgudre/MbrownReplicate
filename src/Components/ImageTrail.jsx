import { useEffect, useRef } from "react";
import gsap from "gsap";

const DEFAULT_IMAGES = [
  "https://cdn.prod.website-files.com/67f69495915db73516335f4d/684029db50577e1d01c9d9eb_02_FourSeasons.avif",
  "https://cdn.prod.website-files.com/67f69495915db73516335f4d/684029eb5e0d55a52d61b287_03_HarleyDavidson.avif",
  "https://cdn.prod.website-files.com/67f69495915db73516335f4d/684029f9406aee5dde47b22f_04_HatfieldMcCoy.avif",
  "https://cdn.prod.website-files.com/67f69495915db73516335f4d/68402a08d3f3a61c0dfc30e4_05_Sub70.avif",
  "https://cdn.prod.website-files.com/67f69495915db73516335f4d/68402a1834ef9009d114c873_06_Keurig.avif",
  "https://cdn.prod.website-files.com/67f69495915db73516335f4d/68402a341830d136e86f3bd4_08_JHW.avif",
  "https://cdn.prod.website-files.com/67f69495915db73516335f4d/683d7a80cd0cde9490c9e89e_Meta.avif",
];

/**
 * Reusable GSAP mouse-image trail overlay.
 * Place inside any `position: relative` section, or pass `containerRef`.
 */
const ImageTrail = ({
  // eslint-disable-next-line react/prop-types
  images = DEFAULT_IMAGES,
  // eslint-disable-next-line react/prop-types
  threshold = 80,
  // eslint-disable-next-line react/prop-types
  maxImages = 16,
  // eslint-disable-next-line react/prop-types
  duration = 0.85,
  // eslint-disable-next-line react/prop-types
  rotationRange = 8,
  // eslint-disable-next-line react/prop-types
  disableOnTouch = true,
  // eslint-disable-next-line react/prop-types
  containerRef = null,
  // eslint-disable-next-line react/prop-types
  className = "",
  // eslint-disable-next-line react/prop-types
  imageClassName = "w-36 h-28 sm:w-44 sm:h-32 md:w-56 md:h-40 object-cover rounded-sm shadow-2xl",
}) => {
  const overlayRef = useRef(null);
  const imgRefs = useRef([]);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay || !images || images.length === 0) return;

    if (disableOnTouch && !window.matchMedia("(pointer: fine)").matches) {
      return;
    }

    const targetEl = containerRef?.current || overlay.parentElement;
    if (!targetEl) return;

    // Preload images for instant trail spawning
    images.forEach((src) => {
      const preload = new Image();
      preload.src = src;
    });

    const pool = imgRefs.current.filter(Boolean);
    if (!pool.length) return;

    gsap.set(pool, {
      opacity: 0,
      scale: 0.82,
      xPercent: -50,
      yPercent: -50,
      force3D: true,
    });

    let lastSpawnX = null;
    let lastSpawnY = null;
    let prevX = null;
    let prevY = null;
    let smoothDx = 0;
    let smoothDy = 0;
    let poolIdx = 0;
    let imgIdx = 0;
    let zCounter = 1;

    const spawnTrailImage = (x, y, dx, dy) => {
      const img = pool[poolIdx];
      img.src = images[imgIdx];

      poolIdx = (poolIdx + 1) % pool.length;
      imgIdx = (imgIdx + 1) % images.length;
      zCounter += 1;

      const clampedDx = Math.max(-50, Math.min(50, dx));
      const clampedDy = Math.max(-50, Math.min(50, dy));
      const tilt = (Math.random() * 2 - 1) * rotationRange;

      gsap.killTweensOf(img);

      const tl = gsap.timeline();

      tl.set(img, {
        x: x - clampedDx * 0.25,
        y: y - clampedDy * 0.25,
        xPercent: -50,
        yPercent: -50,
        scale: 0.82,
        opacity: 0,
        rotation: tilt * 0.5,
        zIndex: zCounter,
        force3D: true,
      });

      // Continuous silky position glide + rotation
      tl.to(
        img,
        {
          x: x + clampedDx * 0.35,
          y: y + clampedDy * 0.35 + 14,
          rotation: tilt,
          duration: 0.65,
          ease: "expo.out",
          force3D: true,
        },
        0
      );

      // Smooth bloom in, then seamlessly dissolve out
      tl.to(
        img,
        {
          opacity: 1,
          scale: 1,
          duration: 0.22,
          ease: "power2.out",
          force3D: true,
        },
        0
      ).to(
        img,
        {
          opacity: 0,
          scale: 0.58,
          duration,
          ease: "sine.inOut",
          force3D: true,
        },
        0.18
      );
    };

    const handleMouseMove = (e) => {
      const rect = overlay.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (prevX === null || prevY === null) {
        prevX = x;
        prevY = y;
      }

      smoothDx = smoothDx * 0.6 + (x - prevX) * 0.4;
      smoothDy = smoothDy * 0.6 + (y - prevY) * 0.4;

      if (lastSpawnX === null || lastSpawnY === null) {
        lastSpawnX = x;
        lastSpawnY = y;
        spawnTrailImage(x, y, 0, 0);
        return;
      }

      const distance = Math.hypot(x - lastSpawnX, y - lastSpawnY);
      if (distance >= threshold) {
        spawnTrailImage(x, y, smoothDx, smoothDy);
        lastSpawnX = x;
        lastSpawnY = y;
      }

      prevX = x;
      prevY = y;
    };

    const handleMouseLeave = () => {
      lastSpawnX = null;
      lastSpawnY = null;
      prevX = null;
      prevY = null;
      smoothDx = 0;
      smoothDy = 0;
    };

    targetEl.addEventListener("mousemove", handleMouseMove);
    targetEl.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      targetEl.removeEventListener("mousemove", handleMouseMove);
      targetEl.removeEventListener("mouseleave", handleMouseLeave);
      pool.forEach((img) => gsap.killTweensOf(img));
    };
  }, [images, threshold, duration, rotationRange, disableOnTouch, containerRef]);

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden z-20 ${className}`}
    >
      {Array.from({ length: maxImages }, (_, idx) => (
        <img
          key={idx}
          ref={(el) => (imgRefs.current[idx] = el)}
          alt=""
          className={`pointer-events-none absolute top-0 left-0 opacity-0 will-change-transform select-none ${imageClassName}`}
        />
      ))}
    </div>
  );
};

export default ImageTrail;
