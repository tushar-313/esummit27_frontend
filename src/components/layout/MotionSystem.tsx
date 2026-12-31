"use client";
import { MotionConfig } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";

// Shared timing for route entrances and progressive section reveals.
const motionTiming = { duration: 480, easing: "cubic-bezier(.22, 1, .36, 1)" };

export function MotionSystem({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Set<Animation>();
    const observed = new WeakSet<Element>();
    const animate = (element: Element, distance: number) => {
      if (media.matches) return;
      const keyframes =
        distance === 0
          ? [{ opacity: 0.25 }, { opacity: 1 }]
          : [
              { opacity: 0.25, transform: `translateY(${distance}px)` },
              { opacity: 1, transform: "translateY(0)" },
            ];
      const animation = element.animate(keyframes, motionTiming);
      animations.add(animation);
      animation.onfinish = () => animations.delete(animation);
    };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animate(entry.target, 12);
        observer.unobserve(entry.target);
      });
    }, { threshold: .08 });
    const scan = () => document.querySelectorAll("main [data-motion-reveal], main section > header, main article > header").forEach((element) => {
      if (observed.has(element)) return;
      observed.add(element);
      observer.observe(element);
    });
    const frame = requestAnimationFrame(() => {
      if (pathname === "/events") return;
      const main = document.querySelector("main");
      if (main) animate(main, 0);
      scan();
    });
    const mutations = new MutationObserver(scan);
    mutations.observe(document.body, { childList: true, subtree: true });
    const reduce = () => { if (media.matches) animations.forEach((animation) => animation.cancel()); };
    media.addEventListener("change", reduce);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      mutations.disconnect();
      animations.forEach((animation) => animation.cancel());
      media.removeEventListener("change", reduce);
    };
  }, [pathname]);
  return <MotionConfig reducedMotion="user" transition={{ duration: .24, ease: [.22, 1, .36, 1] }}>{children}</MotionConfig>;
}
