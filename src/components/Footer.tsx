// Simple SVG social icons (no external icon library needed)
const InstagramIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);
const FacebookIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);
const LinkedinIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
  </svg>
);
const PinterestIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/>
  </svg>
);

const socialLinks = [
  { icon: InstagramIcon, label: "Instagram", href: "https://www.instagram.com/colombolafamiglia/" },
  { icon: FacebookIcon, label: "Facebook", href: "#" },
  { icon: LinkedinIcon, label: "LinkedIn", href: "#" },
  { icon: PinterestIcon, label: "Pinterest", href: "#" },
];

const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Kontakt", href: "/kontakt" },
  { label: "Datenschutzerklärung", href: "/datenschutz" },
  { label: "AGBs", href: "/agb" },
];

export function Footer() {
  return (
    <>
      <style>{`
        .footer-top {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 60px;
          max-width: 1080px;
          margin: 0 auto;
          padding-bottom: 80px;
        }
        .footer-col-heading {
          font-family: "Arboria", "Open Sans", sans-serif;
          font-size: 13px;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: #ffffff;
          margin-bottom: 25px;
        }
        .footer-text {
          font-family: "Arboria", "Open Sans", sans-serif;
          font-size: 14px;
          color: #ffffff;
          line-height: 1.9em;
          font-style: normal;
        }
        .footer-nav a {
          font-family: "Arboria", "Open Sans", sans-serif;
          font-size: 14px;
          color: #ffffff;
          text-decoration: none;
          display: block;
          line-height: 1.9em;
        }
        .footer-nav a:hover {
          text-decoration: underline;
        }
        .social-icons {
          display: flex;
          gap: 15px;
          margin-top: 25px;
        }
        .social-icons a {
          color: rgba(255,255,255,0.8);
          text-decoration: none;
          transition: color 0.2s;
        }
        .social-icons a:hover {
          color: #ffffff;
        }
        .footer-logo-area {
          max-width: 1080px;
          margin: 0 auto;
          padding: 40px 0 20px;
          border-top: 1px solid rgba(255,255,255,0.15);
        }
        .footer-bottom {
          max-width: 1080px;
          margin: 0 auto;
          padding-top: 20px;
          text-align: center;
        }
        @media (max-width: 767px) {
          .footer-top {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }
        @media (min-width: 768px) and (max-width: 1023px) {
          .footer-top {
            grid-template-columns: 1fr 1fr;
          }
        }
      `}</style>

      <footer
        style={{ backgroundColor: "#000000", padding: "80px 40px 40px", color: "#ffffff" }}
      >
        <div className="footer-top">
          {/* COLOMBO ZÜRICH */}
          <div>
            <p className="footer-col-heading">COLOMBO ZÜRICH</p>
            <address className="footer-text">
              Seestrasse 9<br />
              8702 Zollikon<br />
              <br />
              <a
                href="mailto:info@colombo-lafamiglia.ch"
                style={{ color: "#ffffff", textDecoration: "none" }}
              >
                info@colombo-lafamiglia.ch
              </a>
              <br />
              <br />
              <a
                href="tel:+41433050606"
                style={{ color: "#ffffff", textDecoration: "none" }}
              >
                +41 43 305 06 06
              </a>
              <br />
              <br />
              MO: Geschlossen<br />
              DI – FR: 10.00 – 18.30 Uhr<br />
              SA: 09.30 – 17.00 Uhr
            </address>
          </div>

          {/* COLOMBO LICHATELIER */}
          <div>
            <p className="footer-col-heading">COLOMBO LICHATELIER</p>
            <address className="footer-text">
              Sempacherstrasse 6<br />
              6003 Luzern<br />
              <br />
              <a
                href="mailto:info@colombo-lafamiglia.ch"
                style={{ color: "#ffffff", textDecoration: "none" }}
              >
                info@colombo-lafamiglia.ch
              </a>
              <br />
              <br />
              <a
                href="tel:+41414173121"
                style={{ color: "#ffffff", textDecoration: "none" }}
              >
                +41 41 417 31 21
              </a>
              <br />
              <br />
              MO – FR: 10.00 – 12.30 Uhr<br />
              MO – FR: 13.30 – 17.00 Uhr<br />
              SA: Nach Vereinbarung
            </address>
          </div>

          {/* LINKS */}
          <div>
            <p className="footer-col-heading">LINKS</p>
            <nav className="footer-nav">
              {navLinks.map((link) => (
                <a key={link.label} href={link.href}>
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="social-icons">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a key={label} href={href} aria-label={label} target="_blank" rel="noopener noreferrer">
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Logo */}
        <div className="footer-logo-area">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/colombo-logo.svg"
            alt="Colombo"
            style={{
              height: "50px",
              width: "auto",
              display: "block",
              filter: "brightness(0) invert(1)",
            }}
          />
        </div>

        {/* Bottom credit */}
        <div className="footer-bottom">
          <p
            style={{
              fontFamily: '"Arboria", "Open Sans", sans-serif',
              fontSize: "12px",
              color: "rgba(255,255,255,0.4)",
            }}
          >
            created by unwiderstehlich with love
          </p>
        </div>
      </footer>
    </>
  );
}
