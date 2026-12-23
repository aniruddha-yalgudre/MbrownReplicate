import { useEffect, useRef } from "react";

// eslint-disable-next-line react/prop-types
const ScrumbleText = ({ text = "" }) => {
  const textRef = useRef(null);
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()";

  useEffect(() => {
    const element = textRef.current;
    if (!element) return;

    const originalText = text;
    let iterations = 0;
    const maxIterations = Math.max(5, Math.min(originalText.length, 10));

    const interval = setInterval(() => {
      element.textContent = originalText
        .split("")
        .map((letter, index) => {
          if (letter === " ") return " ";
          if (index < iterations) {
            return originalText[index];
          }
          return chars[Math.floor(Math.random() * chars.length)];
        })
        .join("");

      if (iterations >= maxIterations) {
        clearInterval(interval);
        element.textContent = originalText;
      }

      iterations += 1;
    }, 45);

    return () => clearInterval(interval);
  }, [text]);

  return (
    <div ref={textRef} className="font-['mono'] break-words">
      {text}
    </div>
  );
};

export default ScrumbleText;
