"use client";

import { useState } from "react";

const projects = [
  { id: 1, bg: "/images/projekt-hotel-saratz.jpg", title: "Projekt Hotel Saratz" },
  { id: 2, bg: "/images/projekt-fortimo.jpg", title: "Projekt Fortimo" },
  { id: 3, bg: "/images/projekt-fitnessstudio.jpg", title: "Projekt Fitnessstudio" },
  { id: 4, bg: "/images/projekt-boathouse-kehrsiten.jpg", title: "Projekt Boathouse Kehrsiten" },
  { id: 5, bg: "/images/projekt-fuerigen.jpg", title: "Projekt in Fürigen" },
];

export function ProjectsSection() {
  const [current, setCurrent] = useState(0);

  return (
    <>
      <style>{`
        .projects-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          padding: 0 40px 50px;
          max-width: 1080px;
          margin: 0 auto;
        }
        @media (max-width: 767px) {
          .projects-header {
            flex-direction: column;
            gap: 20px;
          }
          .projects-slider-container {
            height: 350px !important;
          }
          .project-slide {
            height: 350px !important;
          }
          .project-slide-title {
            font-size: 24px !important;
          }
          .project-content-box {
            padding: 25px 30px !important;
          }
        }
      `}</style>

      <section style={{ backgroundColor: "#ffffff", paddingTop: "80px" }}>
        {/* Header */}
        <div className="projects-header">
          <div style={{ flex: "0 0 60%" }}>
            <p
              style={{
                fontFamily: '"Arboria", "Open Sans", sans-serif',
                fontSize: "13px",
                letterSpacing: "4px",
                textTransform: "uppercase",
                color: "#666666",
                marginBottom: "20px",
              }}
            >
              UNSERE PROJEKTE
            </p>
            <p
              style={{
                fontFamily: '"Arboria", "Open Sans", sans-serif',
                fontSize: "16px",
                lineHeight: "1.7em",
                color: "#666666",
                maxWidth: "500px",
              }}
            >
              Ausgewählte Projekte, die unsere Leidenschaft für Design, Qualität
              und Individualität widerspiegeln. Jeder Raum ist einzigartig,
              geprägt von Stil, Charakter und Liebe zum Detail.
            </p>
          </div>

          {/* Pagination */}
          <div style={{ display: "flex", gap: "15px", alignItems: "center", paddingTop: "5px" }}>
            {projects.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                style={{
                  fontFamily: '"Arboria", "Open Sans", sans-serif',
                  fontSize: "18px",
                  color: current === i ? "#000000" : "#cccccc",
                  fontWeight: current === i ? 700 : 400,
                  cursor: "pointer",
                  background: "none",
                  border: "none",
                  padding: "0",
                  transition: "color 0.3s ease",
                }}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Slider */}
        <div
          className="projects-slider-container"
          style={{ width: "100%", overflow: "hidden", position: "relative", height: "600px" }}
        >
          <div
            style={{
              display: "flex",
              height: "100%",
              transform: `translateX(-${current * 100}%)`,
              transition: "transform 0.6s ease",
            }}
          >
            {projects.map((project, i) => (
              <div
                key={i}
                className="project-slide"
                style={{
                  flexShrink: 0,
                  width: "100%",
                  height: "600px",
                  position: "relative",
                  backgroundImage: `url(${project.bg})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                {/* Overlay */}
                <div
                  style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.45)" }}
                />
                {/* Content box */}
                <div
                  className="project-content-box"
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%,-50%)",
                    textAlign: "center",
                    background: "rgba(0,0,0,0.45)",
                    padding: "40px 80px",
                    minWidth: "300px",
                  }}
                >
                  <h3
                    className="project-slide-title"
                    style={{
                      fontFamily: '"Sixta", Georgia, serif',
                      fontSize: "36px",
                      color: "#ffffff",
                      fontWeight: 500,
                    }}
                  >
                    {project.title}
                  </h3>
                  <a
                    href="/projekte"
                    style={{
                      fontFamily: '"Arboria", "Open Sans", sans-serif',
                      fontSize: "12px",
                      letterSpacing: "4px",
                      textTransform: "uppercase",
                      color: "#ffffff",
                      display: "inline-block",
                      marginTop: "15px",
                      textDecoration: "none",
                    }}
                  >
                    ENTDECKEN
                    <div
                      style={{
                        width: "60px",
                        height: "1px",
                        background: "#ffffff",
                        margin: "8px auto 0",
                      }}
                    />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Alle Projekte button */}
        <div style={{ textAlign: "center", padding: "60px 40px" }}>
          <a
            href="/projekte"
            style={{
              backgroundColor: "#000000",
              color: "#ffffff",
              fontFamily: '"Arboria", "Open Sans", sans-serif',
              fontSize: "12px",
              letterSpacing: "4px",
              textTransform: "uppercase",
              padding: "15px 40px",
              display: "inline-block",
              textDecoration: "none",
            }}
          >
            ALLE PROJEKTE
          </a>
        </div>
      </section>
    </>
  );
}
