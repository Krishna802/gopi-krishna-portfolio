import { useEffect, useRef } from "react";

function CustomCursor() {
  const glowRef = useRef(null);

  useEffect(() => {
    const glow = glowRef.current;

    if (!glow) return;

    if (window.matchMedia("(pointer: fine)").matches) {
      const handlePointerMove = (event) => {
        glow.style.left = `${event.clientX}px`;
        glow.style.top = `${event.clientY}px`;
        glow.style.opacity = "1";
      };

      window.addEventListener("pointermove", handlePointerMove, {
        passive: true,
      });

      return () => {
        window.removeEventListener("pointermove", handlePointerMove);
      };
    } else {
      glow.remove();
    }
  }, []);

  return (
    <div
      ref={glowRef}
      id="cursorGlow"
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 blur-3xl transition-opacity duration-300 md:block"
      //   style={{
      //     background:
      //       "radial-gradient(circle, rgba(34,211,238,0.16) 0%, rgba(59,130,246,0.07) 45%, transparent 70%)",
      //   }}
      style={{
        background:
          "radial-gradient(circle, rgba(34,211,238,0.28) 0%, rgba(59,130,246,0.14) 45%, transparent 70%)",
      }}
    />
  );
}

export default CustomCursor;