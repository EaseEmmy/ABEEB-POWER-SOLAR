import { useEffect, useRef } from "react";

export default function SiteCursor() {
  const cursorRef = useRef(null);

  useEffect(() => {
    const pointerPreference = window.matchMedia("(hover: hover) and (pointer: fine)");
    const root = document.documentElement;
    const cursor = cursorRef.current;

    function syncPointerPreference() {
      root.classList.toggle("has-site-cursor", pointerPreference.matches);
      if (!pointerPreference.matches && cursor) {
        cursor.dataset.visible = "false";
        cursor.dataset.hover = "false";
      }
    }

    function updateCursor(event) {
      if (!pointerPreference.matches || (event.pointerType && event.pointerType !== "mouse" && event.pointerType !== "pen")) return;
      if (!cursor) return;

      cursor.style.removeProperty("left");
      cursor.style.removeProperty("top");
      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
      cursor.dataset.visible = "true";
      cursor.dataset.hover = event.target instanceof Element && Boolean(
        event.target.closest("a, button, input, select, textarea, [role='button'], [tabindex]:not([tabindex='-1'])"),
      ) ? "true" : "false";
    }

    function hideCursor(event) {
      if (event.relatedTarget || !cursor) return;
      cursor.dataset.visible = "false";
      cursor.dataset.hover = "false";
    }

    syncPointerPreference();
    pointerPreference.addEventListener("change", syncPointerPreference);
    window.addEventListener("pointermove", updateCursor, { passive: true });
    window.addEventListener("pointerout", hideCursor);

    return () => {
      root.classList.remove("has-site-cursor");
      pointerPreference.removeEventListener("change", syncPointerPreference);
      window.removeEventListener("pointermove", updateCursor);
      window.removeEventListener("pointerout", hideCursor);
    };
  }, []);

  return (
    <span className="site-cursor" ref={cursorRef} data-visible="false" data-hover="false" aria-hidden="true">
      <span className="site-cursor-ring" />
      <span className="site-cursor-dot" />
    </span>
  );
}
