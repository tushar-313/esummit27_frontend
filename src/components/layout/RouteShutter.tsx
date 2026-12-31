"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { markHomeEntered } from "@/features/home/state/shutter";
import styles from "./RouteShutter.module.css";

type ShutterPhase = "idle" | "ready" | "closing" | "closed" | "opening";

function isEventsPath(path: string | null): boolean {
  return Boolean(path && (path === "/events" || path.startsWith("/events/")));
}

export function RouteShutter() {
  const pathname = usePathname();
  const router = useRouter();
  const prevPathname = useRef<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const pendingHrefRef = useRef<string | null>(null);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const intervalsRef = useRef<ReturnType<typeof setInterval>[]>([]);
  const rafsRef = useRef<number[]>([]);
  const [phase, setPhase] = useState<ShutterPhase>("idle");

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
    intervalsRef.current.forEach((i) => clearInterval(i));
    intervalsRef.current = [];
    rafsRef.current.forEach((id) => window.cancelAnimationFrame(id));
    rafsRef.current = [];
  }, []);

  const playShutterAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.currentTime = 0.28;
    audio.volume = 0.12;
    void audio.play().catch(() => {});

    const fadeIn = setInterval(() => {
      if (audio.volume >= 0.5) {
        audio.volume = 0.52;
        clearInterval(fadeIn);
        return;
      }
      audio.volume = Math.min(0.52, audio.volume + 0.08);
    }, 30);
    intervalsRef.current.push(fadeIn);

    const startFadeOut = setTimeout(() => {
      clearInterval(fadeIn);
      const fadeOut = setInterval(() => {
        if (audio.volume <= 0.04) {
          audio.pause();
          clearInterval(fadeOut);
          return;
        }
        audio.volume = Math.max(0, audio.volume - 0.05);
      }, 35);
      intervalsRef.current.push(fadeOut);
    }, 740);
    timersRef.current.push(startFadeOut);
  }, []);

  const openShutterCleanly = useCallback(() => {
    clearTimers();
    playShutterAudio();

    const raf1 = window.requestAnimationFrame(() => {
      const raf2 = window.requestAnimationFrame(() => {
        setPhase("opening");
      });
      rafsRef.current.push(raf2);
    });
    rafsRef.current.push(raf1);

    const done = setTimeout(() => {
      setPhase("idle");
      audioRef.current?.pause();
    }, 1150);

    timersRef.current.push(done);
  }, [clearTimers, playShutterAudio]);

  // Intercept any internal route link click to drop the shutter before swapping routes.
  useEffect(() => {
    const onDocumentClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }
      const target = e.target as Element | null;
      const anchor = target?.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) {
        return;
      }
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;
      if (url.pathname === "/") {
        markHomeEntered();
      }

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      // Skip same-route clicks (including hash jumps within the current page).
      if (url.pathname === pathname && url.search === window.location.search) return;

      // Skip shutter when navigating between /events and individual event/workshop containers.
      if (isEventsPath(pathname) && isEventsPath(url.pathname)) return;

      e.preventDefault();
      clearTimers();

      const nextUrl = `${url.pathname}${url.search}${url.hash}`;
      pendingHrefRef.current = url.pathname;
      setPhase("ready");

      const raf1 = window.requestAnimationFrame(() => {
        const raf2 = window.requestAnimationFrame(() => {
          setPhase("closing");
        });
        rafsRef.current.push(raf2);
      });
      rafsRef.current.push(raf1);

      const navTimer = setTimeout(() => {
        setPhase("closed");
        router.push(nextUrl);
      }, 240);

      // Safety fallback in case navigation is blocked or delayed.
      const safetyTimer = setTimeout(() => {
        if (pendingHrefRef.current) {
          pendingHrefRef.current = null;
          openShutterCleanly();
        }
      }, 1800);

      timersRef.current.push(navTimer, safetyTimer);
    };

    document.addEventListener("click", onDocumentClick, { capture: true });
    return () => {
      document.removeEventListener("click", onDocumentClick, { capture: true });
    };
  }, [clearTimers, openShutterCleanly, pathname, router]);

  // Trigger roll-up on every route change (clicked links, programmatic redirects, back/forward).
  useEffect(() => {
    const prev = prevPathname.current;
    if (prev === null) {
      prevPathname.current = pathname;
      return;
    }
    if (pathname === prev) return;
    prevPathname.current = pathname;

    if (isEventsPath(prev) && isEventsPath(pathname)) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const wasClickTransition = Boolean(pendingHrefRef.current);
    pendingHrefRef.current = null;

    if (!wasClickTransition) {
      // Programmatic redirect or browser history navigation: show closed shutter, then roll up.
      clearTimers();
      setPhase("closed");
    }

    const settle = setTimeout(() => {
      openShutterCleanly();
    }, wasClickTransition ? 65 : 50);
    timersRef.current.push(settle);
  }, [clearTimers, openShutterCleanly, pathname]);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/garage-opening.mp3"
        preload="auto"
        aria-hidden="true"
      />
      {phase !== "idle" && (
        <div className={styles.stage} data-phase={phase} aria-hidden="true">
          <div className={styles.backdrop} />
          <div className={styles.roller} />
          <div className={styles.shutter}>
            <div className={styles.shutterTexture} />
            <div className={styles.shutterCenter}>
              <Image
                src="/images/homepage/esummit-2027-logo.png"
                alt=""
                width={1864}
                height={578}
                className={styles.shutterLogo}
                priority
              />
            </div>
            <div className={styles.shutterEdge} />
          </div>
          <div className={styles.railLeft} />
          <div className={styles.railRight} />
        </div>
      )}
    </>
  );
}
