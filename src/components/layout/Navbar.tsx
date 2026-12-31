"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { publicNavigation } from "@/config/navigation";
import { markHomeEntered } from "@/features/home/state/shutter";
import { ESummitLogo } from "@/features/home/components/ESummitLogo";
import { MoreMenu } from "./MoreMenu";
import styles from "./Navbar.module.css";

const navLinks = ["/", "/events", "/speakers", "/about", "/events/workshops"].map(
  (href) => publicNavigation.find((item) => item.href === href)!,
);

function isRouteActive(pathname: string, href: string) {
  if (href.includes("#")) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname() || "/";
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className={`site-navbar ${styles.headerWrap} ${styles.homeHeader}`} data-scrolled={scrolled}>
      <a href="#main" className={styles.skip}>
        Skip to content
      </a>
      <div className={styles.header}>
        <Link
          href="/"
          className={styles.brandGroup}
          aria-label="E-Summit home"
          onClick={(event) => {
            markHomeEntered();
            if (pathname === "/") {
              event.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
        >
          <span className={styles.summitLogo}>
            <ESummitLogo variant="hero" />
          </span>
          <span className={styles.cellLogo}>
            <Image
              src="/images/events/e-cell-logo.png"
              alt="E-Cell"
              fill
              sizes="(min-width: 821px) 3vw, 28px"
              priority
            />
          </span>
        </Link>

        <nav id="primary-navigation" className={styles.nav} aria-label="Main navigation">
          {navLinks.map(({ href, label }) => {
            const active = isRouteActive(pathname, href) && !(href === "/events" && pathname.startsWith("/events/workshops"));
            return (
              <Link
                key={href}
                href={href}
                className={styles.navLink}
                aria-current={active ? "page" : undefined}
                onClick={() => {
                  if (href.startsWith("/#")) markHomeEntered();
                }}
              >
                {label}
              </Link>
            );
          })}
          <MoreMenu key={pathname} />
        </nav>
        <Link href="/register" className={styles.registerLink}>Register</Link>
      </div>
    </header>
  );
}
