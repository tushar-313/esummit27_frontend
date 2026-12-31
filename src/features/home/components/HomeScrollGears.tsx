"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { ShutterState } from "./HomeHero";
import styles from "./HomeScrollGears.module.css";

interface HomeScrollGearsProps {
  shutterState: ShutterState;
  dimmed?: boolean;
}

interface WheelSpark {
  x: number;
  y: number;
  px: number;
  py: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  hot: boolean;
}

export function HomeScrollGears({ shutterState, dimmed = false }: HomeScrollGearsProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (shutterState !== "open" || dimmed) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 500;
    const H = 500;
    canvas.width = W;
    canvas.height = H;

    const sparks: WheelSpark[] = [];
    let rafId = 0;
    let tickCount = 0;

    const emitSparks = (count: number) => {
      // Contact zone where goldGear and largeGear teeth mesh
      const originX = W * 0.44;
      const originY = H * 0.45;
      for (let i = 0; i < count; i++) {
        const angle = -Math.PI * 0.72 + (Math.random() - 0.5) * 1.45;
        const speed = 2.4 + Math.random() * 6.5;
        const sx = originX + (Math.random() - 0.5) * 26;
        const sy = originY + (Math.random() - 0.5) * 26;
        sparks.push({
          x: sx,
          y: sy,
          px: sx,
          py: sy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.8,
          life: 0,
          maxLife: 22 + Math.random() * 30,
          size: 1.1 + Math.random() * 1.8,
          hot: Math.random() < 0.35,
        });
      }
    };

    const tick = () => {
      tickCount += 1;
      if (tickCount % 7 === 0) {
        emitSparks(Math.random() < 0.25 ? 7 : 3);
      }

      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.px = s.x;
        s.py = s.y;
        s.vx *= 0.985;
        s.vy += 0.22;
        s.x += s.vx;
        s.y += s.vy;
        s.life += 1;

        const alpha = Math.max(0, 1 - s.life / s.maxLife);
        if (alpha <= 0.02) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.strokeStyle = s.hot
          ? `rgba(255, 240, 175, ${alpha})`
          : `rgba(255, 108, 28, ${alpha})`;
        ctx.lineWidth = s.size;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(s.px, s.py);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [shutterState, dimmed]);

  return (
    <div
      className={styles.gearsCluster}
      data-home-gears="true"
      data-state={shutterState}
      data-dimmed={dimmed}
      aria-hidden="true"
    >
      <div className={styles.goldGear}>
        <Image
          src="/images/homepage/toolbox/center-gear.png"
          alt=""
          width={736}
          height={736}
          priority
          className={styles.gearImage}
        />
      </div>

      <div className={styles.largeGear}>
        <Image
          src="/images/homepage/hero-gear-large.png"
          alt=""
          width={2160}
          height={2160}
          priority
          className={styles.gearImage}
        />
      </div>

      <canvas ref={canvasRef} className={styles.gearSparksCanvas} aria-hidden="true" />
    </div>
  );
}
