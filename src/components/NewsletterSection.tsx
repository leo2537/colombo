"use client";

import { useState } from "react";

export function NewsletterSection() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Newsletter signup would go here
    setEmail("");
  };

  return (
    <>
      <style>{`
        .newsletter-form {
          display: flex;
          gap: 0;
          align-items: stretch;
          justify-content: center;
          margin-top: 30px;
        }
        .newsletter-input {
          padding: 12px 20px;
          font-size: 14px;
          border: none;
          background: #ffffff;
          color: #333333;
          min-width: 280px;
          outline: none;
          font-family: "Arboria", "Open Sans", sans-serif;
        }
        .newsletter-btn {
          background-color: #000000;
          color: #ffffff;
          font-family: "Arboria", "Open Sans", sans-serif;
          font-size: 12px;
          letter-spacing: 3px;
          text-transform: uppercase;
          padding: 12px 30px;
          border: none;
          cursor: pointer;
        }
        @media (max-width: 639px) {
          .newsletter-form {
            flex-direction: column;
            align-items: center;
          }
          .newsletter-input {
            min-width: 260px;
            width: 100%;
          }
          .newsletter-btn {
            width: 100%;
          }
        }
      `}</style>

      <section style={{ backgroundColor: "#ff7e70", padding: "80px 40px" }}>
        <div
          style={{ maxWidth: "600px", margin: "0 auto", textAlign: "center" }}
        >
          <h3
            style={{
              fontFamily: '"Sixta", Georgia, serif',
              fontSize: "36px",
              color: "#ffffff",
              fontWeight: 500,
              marginBottom: "15px",
            }}
          >
            Newsletter
          </h3>
          <p
            style={{
              fontFamily: '"Arboria", "Open Sans", sans-serif',
              fontSize: "16px",
              color: "#ffffff",
              marginBottom: "0",
            }}
          >
            Inspiration direkt im Postfach
          </p>

          <form className="newsletter-form" onSubmit={handleSubmit}>
            <input
              className="newsletter-input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="E-Mail Adresse"
              required
            />
            <button type="submit" className="newsletter-btn">
              ANMELDEN
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
