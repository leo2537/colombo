"use client";

import { useState, useEffect, useCallback } from "react";

const slides = [
  {
    bg: "/images/slider1.webp",
    text: "Tauche ein in die Welt des stilvollen Wohnens und zeitlosen Designs.",
    btn: "UNSERE NEUIGKEITEN",
  },
  {
    bg: "/images/slider2.webp",
    text: "Tauche ein in die Welt des stilvollen Wohnens und zeitlosen Designs.",
    btn: "UNSERE NEUIGKEITEN",
  },
  {
    bg: "/images/slider3.webp",
    text: "Tauche ein in die Welt des stilvollen Wohnens und zeitlosen Designs.",
    btn: "UNSERE NEUIGKEITEN",
  },
];

export function HeroSlider() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => setCurrent((c) => (c + 1) % slides.length), []);

  useEffect(() => {
    const id = setInterval(next, 4000);
    return () => clearInterval(id);
  }, [next]);

  return (
    <section
      style={{ position: "relative", width: "100%", height: "100vh", overflow: "hidden" }}
    >
      {slides.map((slide, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${slide.bg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: current === i ? 1 : 0,
            transition: "opacity 0.8s ease",
          }}
        >
          {/* Dark overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(32, 32, 32, 0.6)",
            }}
          />
          {/* Content */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              padding: "0 40px",
              zIndex: 2,
            }}
          >
            <p
              style={{
                fontFamily: '"Sixta", Georgia, "Times New Roman", serif',
                fontSize: "clamp(28px, 4vw, 58px)",
                color: "#ffffff",
                fontWeight: 500,
                lineHeight: "1.3em",
                maxWidth: "900px",
                margin: "0 auto",
              }}
            >
              {slide.text}
            </p>
            <a
              href="/neuigkeiten"
              style={{
                backgroundColor: "#000000",
                color: "#ffffff",
                padding: "6px 20px",
                fontFamily: '"Arboria", "Open Sans", sans-serif',
                letterSpacing: "3.5px",
                textTransform: "uppercase",
                fontSize: "11px",
                cursor: "pointer",
                marginTop: "30px",
                display: "inline-block",
                textDecoration: "none",
              }}
            >
              {slide.btn}
            </a>
          </div>
        </div>
      ))}

      {/* Dot indicators */}
      <div
        style={{
          position: "absolute",
          bottom: "30px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: "8px",
          zIndex: 10,
        }}
      >
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Slide ${i + 1}`}
            style={{
              width: "10px",
              height: "10px",
              borderRadius: "50%",
              background: current === i ? "#ff7e70" : "rgba(255,255,255,0.5)",
              border: "none",
              cursor: "pointer",
              transition: "background 0.3s ease",
              padding: 0,
            }}
          />
        ))}
      </div>
    </section>
  );
}
