"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./ESummitLogo.module.css";

type LetterKey = "E" | "S" | "U" | "M" | "I" | "T" | "Y2027";

interface ESummitLogoProps {
  variant?: "shutter" | "hero";
  priority?: boolean;
}

interface Spark {
  x: number;
  y: number;
  px: number;
  py: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  hue: "white" | "gold" | "orange";
}

export function ESummitLogo({ variant = "shutter", priority = true }: ESummitLogoProps) {
  const [hovered, setHovered] = useState<LetterKey | null>(null);
  const [tapped, setTapped] = useState<LetterKey | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!tapped) return;
    const timer = setTimeout(() => setTapped(null), 1600);
    return () => clearTimeout(timer);
  }, [tapped]);

  useEffect(() => {
    if (variant !== "shutter") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 1200;
    const H = 560;
    canvas.width = W;
    canvas.height = H;

    const sparks: Spark[] = [];
    let rafId = 0;
    const startTime = performance.now();

    const letterBursts = [
      { time: 260, x: 0.14, y: 0.56, sx: 0.10, sy: 0.34, count: 14, speed: 0.55, fired: false },
      { time: 600, x: 0.30, y: 0.58, sx: 0.10, sy: 0.32, count: 14, speed: 0.55, fired: false },
      { time: 940, x: 0.48, y: 0.52, sx: 0.12, sy: 0.34, count: 16, speed: 0.6, fired: false },
      { time: 1280, x: 0.66, y: 0.56, sx: 0.11, sy: 0.32, count: 15, speed: 0.55, fired: false },
      { time: 1620, x: 0.79, y: 0.58, sx: 0.06, sy: 0.28, count: 12, speed: 0.5, fired: false },
      { time: 1960, x: 0.87, y: 0.52, sx: 0.08, sy: 0.32, count: 15, speed: 0.55, fired: false },
      { time: 2460, x: 0.93, y: 0.58, sx: 0.06, sy: 0.34, count: 22, speed: 0.7, fired: false },
    ];

    const spawnBurst = (cx: number, cy: number, spreadX: number, spreadY: number, count: number, speedMul = 1) => {
      for (let i = 0; i < count; i++) {
        // Emit tightly around the letter boundary rather than exploding from the center
        const angle = Math.random() * Math.PI * 2;
        const speed = (1.6 + Math.random() * 4.2) * speedMul;
        const edgeX = Math.cos(angle) * (spreadX * 0.52);
        const edgeY = Math.sin(angle) * (spreadY * 0.52);
        const sx = cx + edgeX + (Math.random() - 0.5) * 14;
        const sy = cy + edgeY + (Math.random() - 0.5) * 14;
        const r = Math.random();
        sparks.push({
          x: sx,
          y: sy,
          px: sx,
          py: sy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - Math.random() * 1.2,
          life: 0,
          maxLife: 14 + Math.random() * 14,
          size: 0.75 + Math.random() * 0.85,
          hue: r < 0.35 ? "white" : r < 0.75 ? "gold" : "orange",
        });
      }
    };

    const tick = (now: number) => {
      const elapsed = now - startTime;

      for (const b of letterBursts) {
        if (!b.fired && elapsed >= b.time) {
          b.fired = true;
          spawnBurst(W * b.x, H * b.y, W * b.sx, H * b.sy, b.count, b.speed);
        }
      }

      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.px = s.x;
        s.py = s.y;
        s.vx *= 0.982;
        s.vy += 0.34;
        s.x += s.vx;
        s.y += s.vy;
        s.life += 1;

        if (s.y > H * 0.96 && s.vy > 0) {
          s.y = H * 0.96;
          s.vy *= -0.45;
          s.vx *= 0.82;
        }

        const alpha = Math.max(0, 1 - s.life / s.maxLife);
        if (alpha <= 0.02) {
          sparks.splice(i, 1);
          continue;
        }

        const color =
          s.hue === "white"
            ? `rgba(255, 255, 240, ${alpha})`
            : s.hue === "gold"
              ? `rgba(255, 208, 72, ${alpha})`
              : `rgba(255, 92, 18, ${alpha})`;

        ctx.strokeStyle = color;
        ctx.lineWidth = s.size;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(s.px, s.py);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();

        ctx.fillStyle = `rgba(255, 246, 210, ${alpha * 0.85})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 0.65, 0, Math.PI * 2);
        ctx.fill();
      }

      if (elapsed < 4400 || sparks.length > 0) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, W, H);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [variant]);

  if (variant === "hero") {
    return (
      <div className={styles.logoWrap} data-variant="hero">
        <Image
          src="/images/homepage/esummit-2027-logo.png"
          alt="E-Summit 2027"
          width={1864}
          height={578}
          className={styles.logoImg}
          priority={priority}
        />
      </div>
    );
  }

  const active = hovered ?? tapped;

  function hitProps(letter: LetterKey, label: string) {
    return {
      role: "button" as const,
      tabIndex: 0,
      "aria-label": label,
      onPointerEnter: () => setHovered(letter),
      onPointerLeave: () => setHovered((prev) => (prev === letter ? null : prev)),
      onFocus: () => setHovered(letter),
      onBlur: () => setHovered((prev) => (prev === letter ? null : prev)),
      onClick: () => setTapped(letter),
    };
  }

  const renderPiece = (
    clipClass: string,
    stabClass: string,
    animClass: string,
    keyName: LetterKey,
  ) => {
    const isActive = active === keyName;
    return (
      <div className={`${styles.pieceStab} ${stabClass}`} aria-hidden="true">
        <div
          className={`${styles.pieceLayer} ${animClass}`}
          data-active={isActive ? "true" : undefined}
        >
          <div className={`${styles.pieceClip} ${clipClass}`}>
            <Image
              src="/images/homepage/esummit-2027-logo.png"
              alt=""
              width={1864}
              height={578}
              className={styles.pieceImg}
              priority={priority}
            />
            <div className={styles.glazeSweep} />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div
      className={styles.logoWrap}
      data-variant="shutter"
      aria-label="E-Summit 2027"
    >
      <div className={styles.stage}>
        <div className={styles.cutterFlash} aria-hidden="true" />

        {/* E */}
        {renderPiece(styles.clipE, styles.stabE, styles.animE, "E")}

        {/* S */}
        {renderPiece(styles.clipS, styles.stabS, styles.animS, "S")}

        {/* U: Crane + Container split so crane stays seated while picking up U */}
        {renderPiece(styles.clipCrane, styles.stabU, styles.animCrane, "U")}
        {renderPiece(styles.clipUContainer, styles.stabU, styles.animUContainer, "U")}

        {/* M: Top and bottom 3D stacked blocks */}
        {renderPiece(styles.clipMTop, styles.stabM, styles.animMTop, "M")}
        {renderPiece(styles.clipMBottom, styles.stabM, styles.animMBottom, "M")}

        {/* i: Dot and stem */}
        {renderPiece(styles.clipIDot, styles.stabI, styles.animIDot, "I")}
        {renderPiece(styles.clipIStem, styles.stabI, styles.animIStem, "I")}

        {/* T */}
        {renderPiece(styles.clipT, styles.stabT, styles.animT, "T")}

        {/* 2027 */}
        {renderPiece(styles.clipYear, styles.stabYear, styles.animYear, "Y2027")}

        <canvas ref={canvasRef} className={styles.sparksCanvas} aria-hidden="true" />

        {/* Interactive hit targets matching each letter's bounds */}
        <div className={`${styles.hitZone} ${styles.hitE}`} {...hitProps("E", "Letter E")} />
        <div className={`${styles.hitZone} ${styles.hitS}`} {...hitProps("S", "Letter S")} />
        <div className={`${styles.hitZone} ${styles.hitCrane}`} {...hitProps("U", "Letter U tower crane")} />
        <div className={`${styles.hitZone} ${styles.hitU}`} {...hitProps("U", "Letter U container")} />
        <div className={`${styles.hitZone} ${styles.hitM}`} {...hitProps("M", "Letter M")} />
        <div className={`${styles.hitZone} ${styles.hitI}`} {...hitProps("I", "Letter i")} />
        <div className={`${styles.hitZone} ${styles.hitT}`} {...hitProps("T", "Letter T")} />
        <div className={`${styles.hitZone} ${styles.hitYear}`} {...hitProps("Y2027", "Year 2027")} />
      </div>
    </div>
  );
}
