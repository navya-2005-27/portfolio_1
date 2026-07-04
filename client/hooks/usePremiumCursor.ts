import { useEffect, useRef, useState, type RefObject } from "react";

const DESKTOP_QUERY = "(hover: hover) and (pointer: fine)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const CURSOR_ENABLED_CLASS = "premium-cursor-enabled";
const MAGNETIC_CLASS = "premium-cursor-magnetic";

const INTERACTIVE_SELECTORS = {
  button:
    "button, [role='button'], input[type='button'], input[type='submit'], [data-cursor='button']",
  link: "a[href], [role='link'], [data-cursor='link']",
  card: "[data-cursor='card']",
  image: "img, [data-cursor='image']",
};

type CursorMode = "default" | "button" | "card" | "link" | "image";

type CursorRefs = {
  shellRef: RefObject<HTMLDivElement>;
  dotRef: RefObject<HTMLDivElement>;
  ringRef: RefObject<HTMLDivElement>;
  glowRef: RefObject<HTMLDivElement>;
};

type CursorState = {
  x: number;
  y: number;
  ringX: number;
  ringY: number;
  glowX: number;
  glowY: number;
  targetX: number;
  targetY: number;
  visible: boolean;
  mode: CursorMode;
  magneticTarget: HTMLElement | null;
  magneticX: number;
  magneticY: number;
  rafId: number;
};

function isElement(value: EventTarget | null): value is Element {
  return value instanceof Element;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function lerp(current: number, target: number, amount: number) {
  return current + (target - current) * amount;
}

function getCursorMode(target: EventTarget | null): {
  mode: CursorMode;
  magneticTarget: HTMLElement | null;
} {
  if (!isElement(target)) {
    return { mode: "default", magneticTarget: null };
  }

  const buttonTarget = target.closest(INTERACTIVE_SELECTORS.button);
  if (buttonTarget) {
    return { mode: "button", magneticTarget: buttonTarget as HTMLElement };
  }

  const linkTarget = target.closest(INTERACTIVE_SELECTORS.link);
  if (linkTarget) {
    return { mode: "link", magneticTarget: null };
  }

  const cardTarget = target.closest(INTERACTIVE_SELECTORS.card);
  if (cardTarget) {
    return { mode: "card", magneticTarget: null };
  }

  const imageTarget = target.closest(INTERACTIVE_SELECTORS.image);
  if (imageTarget) {
    return { mode: "image", magneticTarget: null };
  }

  return { mode: "default", magneticTarget: null };
}

export function usePremiumCursor(): CursorRefs & { isEnabled: boolean } {
  const shellRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const [isEnabled, setIsEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const desktopQuery = window.matchMedia(DESKTOP_QUERY);
    const motionQuery = window.matchMedia(REDUCED_MOTION_QUERY);

    if (!desktopQuery.matches || motionQuery.matches) {
      return;
    }

    const shellElement = shellRef.current;
    const dotElement = dotRef.current;
    const ringElement = ringRef.current;
    const glowElement = glowRef.current;

    if (!shellElement || !dotElement || !ringElement || !glowElement) {
      return;
    }

    setIsEnabled(true);
    document.body.classList.add(CURSOR_ENABLED_CLASS);

    const state: CursorState = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      ringX: window.innerWidth / 2,
      ringY: window.innerHeight / 2,
      glowX: window.innerWidth / 2,
      glowY: window.innerHeight / 2,
      targetX: window.innerWidth / 2,
      targetY: window.innerHeight / 2,
      visible: false,
      mode: "default",
      magneticTarget: null,
      magneticX: 0,
      magneticY: 0,
      rafId: 0,
    };

    const resetMagneticTarget = () => {
      if (state.magneticTarget) {
        state.magneticTarget.style.transform = "";
        state.magneticTarget.style.removeProperty("will-change");
        state.magneticTarget.classList.remove(MAGNETIC_CLASS);
      }

      state.magneticTarget = null;
      state.magneticX = 0;
      state.magneticY = 0;
    };

    const setShellVisibility = (visible: boolean) => {
      shellElement.style.opacity = visible ? "1" : "0";
    };

    const handlePointerMove = (event: PointerEvent) => {
      state.targetX = event.clientX;
      state.targetY = event.clientY;
      state.visible = true;

      const cursorState = getCursorMode(event.target);
      state.mode = cursorState.mode;

      if (state.magneticTarget && state.magneticTarget !== cursorState.magneticTarget) {
        state.magneticTarget.style.transform = "";
        state.magneticTarget.style.removeProperty("will-change");
        state.magneticTarget.classList.remove(MAGNETIC_CLASS);
        state.magneticX = 0;
        state.magneticY = 0;
      }

      state.magneticTarget = cursorState.magneticTarget;

      if (state.magneticTarget) {
        state.magneticTarget.classList.add(MAGNETIC_CLASS);
        state.magneticTarget.style.willChange = "transform";
      }

      setShellVisibility(true);
    };

    const handlePointerLeave = () => {
      state.visible = false;
      setShellVisibility(false);
      resetMagneticTarget();
    };

    const handleWindowBlur = () => {
      state.visible = false;
      setShellVisibility(false);
      resetMagneticTarget();
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        state.visible = false;
        setShellVisibility(false);
        resetMagneticTarget();
      }
    };

    const handleDesktopQueryChange = () => {
      if (!desktopQuery.matches || motionQuery.matches) {
        state.visible = false;
        setShellVisibility(false);
        resetMagneticTarget();
      }
    };

    const animate = (time: number) => {
      state.x = lerp(state.x, state.targetX, 0.16);
      state.y = lerp(state.y, state.targetY, 0.16);
      state.ringX = lerp(state.ringX, state.x, 0.1);
      state.ringY = lerp(state.ringY, state.y, 0.1);
      state.glowX = lerp(state.glowX, state.x, 0.06);
      state.glowY = lerp(state.glowY, state.y, 0.06);

      const pulse = state.mode === "card" ? (Math.sin(time / 160) + 1) * 0.5 : 0;

      const dotSizeMap: Record<CursorMode, number> = {
        default: 7,
        button: 7,
        card: 7,
        link: 4,
        image: 7,
      };

      const ringSizeMap: Record<CursorMode, number> = {
        default: 42,
        button: 50,
        card: 44,
        link: 20,
        image: 46,
      };

      const glowSizeMap: Record<CursorMode, number> = {
        default: 72,
        button: 78,
        card: 76,
        link: 34,
        image: 82,
      };

      const ringOpacityMap: Record<CursorMode, number> = {
        default: 0.45,
        button: 0.5,
        card: 0.42,
        link: 0.8,
        image: 0.5,
      };

      const glowOpacityMap: Record<CursorMode, number> = {
        default: 0.22,
        button: 0.28,
        card: 0.24,
        link: 0.34,
        image: 0.34,
      };

      const dotScaleMap: Record<CursorMode, number> = {
        default: 1,
        button: 1,
        card: 1,
        link: 1.08,
        image: 1,
      };

      const ringScaleMap: Record<CursorMode, number> = {
        default: 1,
        button: 1,
        card: 1 + pulse * 0.03,
        link: 0.68,
        image: 1,
      };

      const glowScaleMap: Record<CursorMode, number> = {
        default: 1,
        button: 1,
        card: 1 + pulse * 0.05,
        link: 0.72,
        image: 1,
      };

      dotElement.style.width = `${dotSizeMap[state.mode]}px`;
      dotElement.style.height = `${dotSizeMap[state.mode]}px`;
      dotElement.style.transform = `translate3d(${state.x}px, ${state.y}px, 0) translate3d(-50%, -50%, 0) scale(${dotScaleMap[state.mode]})`;

      ringElement.style.width = `${ringSizeMap[state.mode]}px`;
      ringElement.style.height = `${ringSizeMap[state.mode]}px`;
      ringElement.style.opacity = String(ringOpacityMap[state.mode]);
      ringElement.style.transform = `translate3d(${state.ringX}px, ${state.ringY}px, 0) translate3d(-50%, -50%, 0) scale(${ringScaleMap[state.mode]})`;

      glowElement.style.width = `${glowSizeMap[state.mode]}px`;
      glowElement.style.height = `${glowSizeMap[state.mode]}px`;
      glowElement.style.opacity = String(glowOpacityMap[state.mode]);
      glowElement.style.transform = `translate3d(${state.glowX}px, ${state.glowY}px, 0) translate3d(-50%, -50%, 0) scale(${glowScaleMap[state.mode]})`;

      shellElement.style.transform = `translate3d(${state.x}px, ${state.y}px, 0)`;

      if (state.magneticTarget) {
        const rect = state.magneticTarget.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const offsetX = state.x - centerX;
        const offsetY = state.y - centerY;
        const distance = Math.hypot(offsetX, offsetY);
        const influence = clamp(1 - distance / 180, 0, 1);
        const desiredX = offsetX * 0.08 * influence;
        const desiredY = offsetY * 0.08 * influence;

        state.magneticX = lerp(state.magneticX, desiredX, 0.18);
        state.magneticY = lerp(state.magneticY, desiredY, 0.18);

        state.magneticTarget.style.transform = `translate3d(${state.magneticX}px, ${state.magneticY}px, 0)`;
      }

      state.rafId = window.requestAnimationFrame(animate);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    window.addEventListener("blur", handleWindowBlur);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    desktopQuery.addEventListener("change", handleDesktopQueryChange);
    motionQuery.addEventListener("change", handleDesktopQueryChange);

    setShellVisibility(false);
    state.rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(state.rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("blur", handleWindowBlur);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      desktopQuery.removeEventListener("change", handleDesktopQueryChange);
      motionQuery.removeEventListener("change", handleDesktopQueryChange);
      document.body.classList.remove(CURSOR_ENABLED_CLASS);
      resetMagneticTarget();
    };
  }, []);

  return { shellRef, dotRef, ringRef, glowRef, isEnabled };
}