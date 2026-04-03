const services = [
  {
    image: "/images/home-interior.webp",
    title: "Interior Design",
    body: "Wir bieten Einrichtungsberatung, die Ästhetik, Charakter und Individualität vereint und Räume mit zeitloser Eleganz gestaltet, die Persönlichkeit und Wohlgefühl ausstrahlen.",
  },
  {
    image: "/images/home-licht.webp",
    title: "Licht & Konzept",
    body: "Licht ist mehr als Funktion. Es formt Atmosphäre und Wohlbefinden. Mit Kreativität und Präzision gestalten wir Konzepte, die Räume im besten Licht erscheinen lassen.",
  },
  {
    image: "/images/home-hospitality.webp",
    title: "Hospitality & Care",
    body: "Mit Leidenschaft für Design gestalten wir Räume für Gastronomie, Hotellerie und Gesundheitsbereich. Ästhetik und Funktionalität vereinen sich zu Orten, an denen sich Menschen wohlfühlen.",
  },
  {
    image: "/images/home-architektur.webp",
    title: "Architektur & Planung",
    body: "Wir unterstützen Architekt:innen und Innenarchitekt:innen mit exklusiven Angeboten, enger Zusammenarbeit und kreativen Lösungen für Projekte, die Visionen Wirklichkeit werden lassen.",
  },
];

export function ServicesSection() {
  return (
    <>
      <style>{`
        .services-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          width: 100%;
        }
        .service-card {
          position: relative;
          height: 550px;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        @media (max-width: 639px) {
          .services-grid {
            grid-template-columns: 1fr;
          }
          .service-card {
            height: 400px;
          }
        }
      `}</style>

      <section style={{ padding: 0, margin: 0 }}>
        <div className="services-grid">
          {services.map((service) => (
            <div
              key={service.title}
              className="service-card"
              style={{
                backgroundImage: `url(${service.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              {/* Overlay */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "rgba(0, 0, 0, 0.5)",
                  zIndex: 1,
                }}
              />
              {/* Content */}
              <div
                style={{
                  position: "relative",
                  zIndex: 2,
                  textAlign: "center",
                  padding: "40px",
                  maxWidth: "460px",
                }}
              >
                <h3
                  style={{
                    fontFamily: '"Sixta", Georgia, serif',
                    fontSize: "40px",
                    color: "#ffffff",
                    fontWeight: 500,
                    marginBottom: "20px",
                    lineHeight: "1.2",
                  }}
                >
                  {service.title}
                </h3>
                <p
                  style={{
                    fontFamily: '"Arboria", "Open Sans", sans-serif',
                    fontSize: "15px",
                    color: "#ffffff",
                    lineHeight: "1.7em",
                    marginBottom: "25px",
                  }}
                >
                  {service.body}
                </p>
                <a
                  href="/services"
                  style={{
                    fontFamily: '"Arboria", "Open Sans", sans-serif',
                    fontSize: "12px",
                    letterSpacing: "4px",
                    textTransform: "uppercase",
                    color: "#ffffff",
                    display: "inline-block",
                    textDecoration: "none",
                  }}
                >
                  MEHR DAZU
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
      </section>
    </>
  );
}
