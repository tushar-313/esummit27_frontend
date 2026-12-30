import { useId } from "react";
import styles from "./EventsPage.module.css";

/** Hydraulic grapple kept inside the scene's hoist collision envelope. */
export function CraneHoist({ className }: { className: string }) {
  const id = useId();
  const paint = (name: string) => `url(#${id}-${name})`;

  return (
    <svg className={className} viewBox="0 0 280 320" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-paint`} x1="106" y1="20" x2="172" y2="87" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffe39a" />
          <stop offset=".22" stopColor="#eeb53c" />
          <stop offset=".65" stopColor="#cb861b" />
          <stop offset="1" stopColor="#87500e" />
        </linearGradient>
        <linearGradient id={`${id}-steel`} x1="119" y1="0" x2="158" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="#333b40" />
          <stop offset=".28" stopColor="#a7afb0" />
          <stop offset=".45" stopColor="#edf0e8" />
          <stop offset=".62" stopColor="#7d8788" />
          <stop offset="1" stopColor="#30393d" />
        </linearGradient>
        <linearGradient id={`${id}-edge`} x2="1" y2="1">
          <stop stopColor="#62676a" />
          <stop offset=".45" stopColor="#262c2f" />
          <stop offset="1" stopColor="#101719" />
        </linearGradient>
        <pattern id={`${id}-hazard`} width="18" height="16" patternUnits="userSpaceOnUse" patternTransform="skewX(-30)">
          <rect width="18" height="16" fill="#e9ad30" />
          <rect width="9" height="16" fill="#252b2b" />
        </pattern>
        <radialGradient id={`${id}-bolt`} cx=".3" cy=".25">
          <stop stopColor="#e3e5de" />
          <stop offset=".5" stopColor="#8a9190" />
          <stop offset="1" stopColor="#303638" />
        </radialGradient>
        <linearGradient id={`${id}-arm`} x1="0" y1="0" x2=".8" y2=".5">
          <stop stopColor="#ffe4a0" />
          <stop offset=".25" stopColor="#dda63d" />
          <stop offset=".65" stopColor="#b87921" />
          <stop offset="1" stopColor="#79501e" />
        </linearGradient>
        <linearGradient id={`${id}-jaw`} x1="0" y1="0" x2="1" y2=".4">
          <stop stopColor="#828d8e" />
          <stop offset=".25" stopColor="#465357" />
          <stop offset=".7" stopColor="#263237" />
          <stop offset="1" stopColor="#101c22" />
        </linearGradient>
      </defs>

      {/* Compact sheave housing. */}
      <g transform="translate(28 0) scale(.8 1)">
      <rect x="120" y="0" width="38" height="38" rx="16" fill={paint("edge")} stroke="#171d1f" strokeWidth="2" />
      <path d="M125 2v22m28-22v22" stroke="#b0b5ad" strokeWidth="2" />
      <path d="M112 14 120 8h38l10 9 5 40-17 42h-29l-19-41Z" fill={paint("edge")} stroke="#30302a" strokeWidth="1.5" />
      <path d="m108 19 11-8h34l12 10 2 35-15 38h-26l-18-38Z" fill={paint("paint")} stroke="#78541d" strokeWidth="1.5" />
      <path d="m111 21 9-7h31l10 9M111 25v28l17 37h20" stroke="#ffedb2" strokeOpacity=".65" strokeWidth="1.5" />
      <path d="m165 23 3 33-16 38 5 5 16-42-5-40Z" fill="#694415" fillOpacity=".65" />
      <path d="M109 29h56v18h-56Z" fill={paint("hazard")} />
      <path d="M110 29h54M110 48h55" stroke="#ffe6a1" strokeOpacity=".5" />
      <circle cx="137" cy="64" r="15" fill="#a66c1b" stroke="#f2c765" />
      <circle cx="137" cy="64" r="10" fill={paint("steel")} stroke="#5a5645" strokeWidth="2" />
      <circle cx="137" cy="64" r="4" fill="#3b4140" />
      {[ [119, 23], [153, 23], [118, 52], [157, 52], [130, 85], [146, 85] ].map(([cx, cy]) => (
        <g key={`${cx}-${cy}`}>
          <circle cx={cx} cy={cy} r="3" fill={paint("bolt")} stroke="#6b501f" strokeWidth=".8" />
          <path d={`M${cx - 1.3} ${cy + .8}l2.6-1.6`} stroke="#384041" strokeWidth=".8" />
        </g>
      ))}
      <path d="m115 56 3 8m7-46 8-1m19 61-3 7" stroke="#ffedb2" strokeOpacity=".45" />

      </g>

      {/* Load-bearing swivel and boxed grapple crosshead. */}
      <rect x="127" y="94" width="25" height="27" rx="4" fill={paint("steel")} stroke="#343b3c" strokeWidth="2" />
      <path d="M127 101h25m-25 12h25" stroke="#343b3c" strokeWidth="3" />
      <path d="m96 126 8-8h72l8 8v25H96Z" fill={paint("edge")} stroke="#242b2d" strokeWidth="2" />
      <path d="M97 126h86v22H97Z" fill={paint("arm")} stroke="#70501e" strokeWidth="2" />
      <path d="M100 129h80v5H100Z" fill={paint("hazard")} />
      <rect x="128" y="134" width="24" height="10" rx="2" fill="#293135" />
      <path d="M133 137h14m-14 4h9" stroke="#aeb5ae" strokeWidth="1.3" />

      {/* Slender steel fingers rotate about the two crosshead pins. */}
      {[false, true].map((right) => (
        <g key={String(right)} transform={right ? "translate(280 0) scale(-1 1)" : undefined}>
          <g className={styles.clawArm}>
            <path d="M101 150 53 218 32 266 42 292 67 315" stroke="#29363c" strokeWidth="10" strokeLinejoin="round" />
            <path d="M101 150 53 218 32 266" stroke={paint("arm")} strokeWidth="7" strokeLinejoin="round" />
            <path d="M99 151 50 219 30 265" stroke="#f4d28a" strokeWidth="1.5" />
            <path d="m32 266 10 26 25 23-16-6-18-16-8-26Z" fill={paint("jaw")} stroke="#35434a" strokeWidth="1" />
            <path d="m30 270 9 23 23 19" stroke="#aeb9b9" strokeWidth="1.5" />
            <path d="m53 303 14 12-12-5Z" fill="#c3ccca" />
            <path d="M110 151c-21-5-43 30-38 42" stroke="#303d42" strokeWidth="2.5" />
            <path d="m109 156-32 48" stroke="#364146" strokeWidth="9" strokeLinecap="round" />
            <path d="m109 156-32 48" stroke={paint("arm")} strokeWidth="6" strokeLinecap="round" />
            <path d="m106 158-29 44" stroke="#ffe0a0" strokeWidth="1" />
            <path d="m77 204-36 53" stroke="#3c4b51" strokeWidth="5" />
            <path d="m77 204-36 53" stroke="#c5d1d1" strokeWidth="3" />
            <path d="m73 201 7 5" stroke="#3b484e" strokeWidth="3" />
            {[ [101, 150, 6], [109, 156, 4], [34, 261, 5] ].map(([cx, cy, r]) => (
              <g key={`${cx}-${cy}`}>
                <circle cx={cx} cy={cy} r={r} fill="#465358" stroke="#d5bc86" strokeWidth="1.3" />
                <circle cx={cx} cy={cy} r={r * .55} fill={paint("bolt")} />
              </g>
            ))}
          </g>
        </g>
      ))}
    </svg>
  );
}
