const igImages = [
  {
    src: "https://cdn.trustindex.io/feed/Instagram/80/c3/80c3f0afeed2f2f0aa16e4870fb7001583d6064e/0.webp",
    alt: "Colombo la famiglia Instagram",
  },
  {
    src: "https://cdn.trustindex.io/feed/Instagram/d4/24/d424249a2e9008ff3b93a299c1959a1f4f6b0b69/0.webp",
    alt: "Colombo la famiglia Instagram",
  },
  {
    src: "https://cdn.trustindex.io/feed/Instagram/00/53/005351030cd8c66e0db1e3b2fceb10698898d2c0/0.webp",
    alt: "Colombo la famiglia Instagram",
  },
];

export function InstagramSection() {
  return (
    <>
      <style>{`
        .ig-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 20px;
          margin-bottom: 50px;
        }
        .ig-card {
          overflow: hidden;
          border: 1px solid rgba(0,0,0,0.08);
          padding: 8px;
          background: #ffffff;
        }
        .ig-card img {
          width: 100%;
          height: auto;
          display: block;
          aspect-ratio: 4 / 5;
          object-fit: cover;
        }
        @media (max-width: 767px) {
          .ig-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (min-width: 768px) and (max-width: 1023px) {
          .ig-grid {
            grid-template-columns: 1fr 1fr;
          }
        }
      `}</style>

      <section style={{ backgroundColor: "#f6f6f6", padding: "80px 40px" }}>
        <div style={{ maxWidth: "1080px", margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: '"Sixta", Georgia, serif',
              fontSize: "clamp(32px, 3.5vw, 48px)",
              color: "#000000",
              fontWeight: 500,
              marginBottom: "50px",
              textAlign: "left",
            }}
          >
            Folge uns auf Instagram
          </h2>

          <div className="ig-grid">
            {igImages.map((img, i) => (
              <div key={i} className="ig-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.src} alt={img.alt} />
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center" }}>
            <a
              href="https://www.instagram.com/colombolafamiglia/"
              target="_blank"
              rel="noopener noreferrer"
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
              FOLLOW US ON INSTAGRAM
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
