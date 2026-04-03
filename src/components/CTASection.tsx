export function CTASection() {
  return (
    <>
      <style>{`
        .cta-btn {
          font-family: "Arboria", "Open Sans", sans-serif;
          font-size: 14px;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: #ffffff;
          background: transparent;
          border: 1px solid #ffffff;
          padding: 15px 50px;
          cursor: pointer;
          display: inline-block;
          text-decoration: none;
          transition: background 0.3s ease, color 0.3s ease;
        }
        .cta-btn:hover {
          background: #ffffff;
          color: #000000;
        }
      `}</style>

      <section
        style={{
          backgroundColor: "#000000",
          padding: "100px 40px",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <p
            style={{
              fontFamily: '"Sixta", Georgia, "Times New Roman", serif',
              fontSize: "clamp(24px, 3vw, 36px)",
              color: "#ffffff",
              fontWeight: 500,
              lineHeight: "1.5em",
              marginBottom: "50px",
            }}
          >
            Unsere Einrichtung erzählt Geschichten von Kunst, Zeitlosigkeit, und
            Komfort. Gemeinsam erzählen wir deine.
          </p>
          <a href="/kontakt" className="cta-btn">
            Let&apos;s Talk
          </a>
        </div>
      </section>
    </>
  );
}
