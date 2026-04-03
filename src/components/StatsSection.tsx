const stats = [
  { number: "56", label: "PROJEKTE" },
  { number: "2", label: "SHOWROOM" },
  { number: "72", label: "MARKEN" },
];

export function StatsSection() {
  return (
    <>
      <style>{`
        .stats-layout {
          display: flex;
          align-items: flex-end;
        }
        .stats-image-col {
          flex: 0 0 65%;
          position: relative;
        }
        .stats-image-col img {
          width: 100%;
          height: 600px;
          object-fit: cover;
          display: block;
        }
        .stats-row {
          display: flex;
          gap: 80px;
          padding: 60px 40px;
        }
        .stats-pink-box {
          flex: 0 0 40%;
          background-color: #ffd0c3;
          padding: 60px 50px;
          margin-left: -5%;
          align-self: flex-end;
        }
        @media (max-width: 767px) {
          .stats-layout {
            flex-direction: column;
          }
          .stats-image-col {
            flex: 0 0 100%;
            width: 100%;
          }
          .stats-image-col img {
            height: 300px;
          }
          .stats-pink-box {
            flex: 0 0 100%;
            width: 100%;
            margin-left: 0;
            padding: 40px 20px;
          }
          .stats-row {
            gap: 30px;
            padding: 40px 20px;
            justify-content: space-around;
          }
        }
      `}</style>

      <section style={{ backgroundColor: "#ffffff" }}>
        <div className="stats-layout">
          {/* Image column */}
          <div className="stats-image-col">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/meridiani-featured.jpg" alt="Colombo Showroom" />

            {/* Stats below image */}
            <div className="stats-row">
              {stats.map((s) => (
                <div
                  key={s.label}
                  style={{ display: "flex", flexDirection: "column" }}
                >
                  <span
                    style={{
                      fontFamily: '"Sixta", Georgia, serif',
                      fontSize: "64px",
                      color: "#000000",
                      fontWeight: 500,
                      lineHeight: 1,
                    }}
                  >
                    {s.number}
                  </span>
                  <span
                    style={{
                      fontFamily: '"Arboria", "Open Sans", sans-serif',
                      fontSize: "12px",
                      letterSpacing: "4px",
                      textTransform: "uppercase",
                      color: "#666666",
                      marginTop: "10px",
                    }}
                  >
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Pink box */}
          <div className="stats-pink-box">
            <p
              style={{
                fontFamily: '"Arboria", "Open Sans", sans-serif',
                fontSize: "18px",
                lineHeight: "1.8em",
                color: "#000000",
              }}
            >
              Dank unserer Designkompetenz entstehen Räume, die Stil und
              Behaglichkeit vereinen und Häuser in Zuhause verwandeln.
            </p>
            <a
              href="/ueber-uns"
              style={{
                fontFamily: '"Arboria", "Open Sans", sans-serif',
                fontSize: "12px",
                letterSpacing: "4px",
                textTransform: "uppercase",
                color: "#000000",
                display: "block",
                marginTop: "30px",
                textDecoration: "none",
              }}
            >
              ÜBER UNS
              <div
                style={{
                  width: "80px",
                  height: "2px",
                  backgroundColor: "#000000",
                  marginTop: "8px",
                }}
              />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
