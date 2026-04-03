export function NewsSection() {
  return (
    <>
      <style>{`
        .news-row {
          display: flex;
          gap: 60px;
          align-items: flex-start;
          max-width: 1080px;
          margin: 0 auto;
        }
        .news-text-col {
          flex: 0 0 50%;
          max-width: 50%;
        }
        .news-image-col {
          flex: 0 0 50%;
          max-width: 50%;
        }
        @media (max-width: 767px) {
          .news-row {
            flex-direction: column;
          }
          .news-text-col,
          .news-image-col {
            flex: 0 0 100%;
            max-width: 100%;
          }
        }
      `}</style>

      <section style={{ backgroundColor: "#ffffff", padding: "80px 40px" }}>
        {/* Section header */}
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <p
            style={{
              fontFamily: '"Arboria", "Open Sans", sans-serif',
              fontSize: "13px",
              letterSpacing: "4px",
              textTransform: "uppercase",
              color: "#666666",
            }}
          >
            NEWS &amp; BLOG
          </p>
        </div>

        {/* Article row */}
        <div className="news-row">
          {/* Text column */}
          <div className="news-text-col">
            <h3
              style={{
                fontFamily: '"Sixta", Georgia, serif',
                fontSize: "28px",
                color: "#000000",
                fontWeight: 500,
                marginBottom: "25px",
                lineHeight: "1.3",
              }}
            >
              Neueröffnung Lichtatelier
            </h3>
            <p
              style={{
                fontFamily: '"Arboria", "Open Sans", sans-serif',
                fontSize: "15px",
                lineHeight: "1.8em",
                color: "#666666",
              }}
            >
              Colombo Lichtatelier – Raum für Licht, Ideen und Atmosphäre Mit
              dem neuen Lichtatelier erweitert Colombo la famiglia AG sein
              Showroom-Konzept um eine eigenständige Kompetenz im Bereich der
              Lichtplanung. Der Raum versteht sich nicht nur als
              Präsentationsfläche für hochwertige Leuchten internationaler
              Designmarken wie Flos, Vibia oder Giopato&Coombes, sondern als
              kreatives Atelier für ganzheitliche Lichtkonzepte. Licht wird [...]
            </p>
            <a
              href="/blog"
              style={{
                fontFamily: '"Arboria", "Open Sans", sans-serif',
                fontSize: "12px",
                letterSpacing: "4px",
                textTransform: "uppercase",
                color: "#000000",
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginTop: "30px",
                textDecoration: "none",
              }}
            >
              WEITER LESEN
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/pfeil.svg"
                alt=""
                style={{ width: "47px", height: "12px" }}
              />
            </a>
          </div>

          {/* Image column */}
          <div className="news-image-col">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/news-lichtatelier.jpg"
              alt="Lichtatelier"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </div>
        </div>

        {/* All posts button */}
        <div style={{ textAlign: "center", marginTop: "60px" }}>
          <a
            href="/blog"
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
            ALLE BEITRÄGE
          </a>
        </div>
      </section>
    </>
  );
}
