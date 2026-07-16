import { useRef, useState, useEffect, useCallback } from "react";

export function useMouseMagnet<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [style, setStyle] = useState<React.CSSProperties>({});

  const handleMouseMove = useCallback((event: MouseEvent) => {
    const element = ref.current;
    if (!element) return;

    const rect = element.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;

    setStyle({
      transform: `translate(${x * 0.2}px, ${y * 0.2}px)`,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setStyle({ transform: "translate(0, 0)" });
  }, []);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    element.addEventListener("mousemove", handleMouseMove);
    element.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      element.removeEventListener("mousemove", handleMouseMove);
      element.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [handleMouseMove, handleMouseLeave]);

  return { ref, style };
}
