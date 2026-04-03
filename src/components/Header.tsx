"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        zIndex: 9999,
        backgroundColor: scrolled ? "rgba(255, 208, 195, 1)" : "transparent",
        transition: "background-color 0.3s ease",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "20px 40px",
        }}
      >
        <Link href="/" style={{ display: "block" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/colombo-logo.svg"
            alt="Colombo"
            style={{ height: "40px", width: "auto", display: "block" }}
          />
        </Link>
        <button
          aria-label="Menü öffnen"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            display: "flex",
            flexDirection: "column",
            gap: "5px",
            padding: "5px",
          }}
        >
          <span
            style={{
              display: "block",
              width: "30px",
              height: "2px",
              backgroundColor: "#ffffff",
            }}
          />
          <span
            style={{
              display: "block",
              width: "30px",
              height: "2px",
              backgroundColor: "#ffffff",
            }}
          />
          <span
            style={{
              display: "block",
              width: "30px",
              height: "2px",
              backgroundColor: "#ffffff",
            }}
          />
        </button>
      </div>
    </header>
  );
}
