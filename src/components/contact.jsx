import { useState, useEffect } from "react";

const contacts = [
  {
    label: "Email",
    value: "contact.naabil@gmail.com",
    link: "mailto:contact.naabil@gmail.com",
  },
  {
    label: "GitHub",
    value: "github.com/naabilworks",
    link: "https://github.com/naabilworks",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/naabilmaulana",
    link: "https://www.linkedin.com/in/naabil-maulana-6ba9032b7",
  },
];

const useWindowWidth = () => {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const fn = () => setWidth(window.innerWidth);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return width;
};

const BLACK = "#0A0A0A";
const GRAY  = "#8A8A8A";

export default function Contact() {
  const w        = useWindowWidth();
  const isMobile = w < 768;
  const isTablet = w >= 768 && w < 1024;

  return (
    <section
      style={{
        minHeight: "calc(var(--vh, 1vh) * 100)",
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr" : isTablet ? "160px 1fr" : "220px 1fr",
        alignItems: "start",
        gap: isMobile ? "0" : "3rem",
        padding: isMobile ? "4rem 1.5rem" : isTablet ? "6rem 2rem" : "8rem 3rem",
        background: "#FFFFFF",
        borderTop: "1px solid #ECECEC",
      }}
    >
      {/* SIDEBAR */}
      {isMobile ? (
        <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2.5rem" }}>
          <span style={{ fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.25em", color: "#999" }}>05</span>
          <p style={{ margin: 0, fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", color: BLACK }}>Contact</p>
        </div>
      ) : (
        // ✅ FIX: hapus position sticky & top, sidebar diam di atas
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", alignSelf: "start" }}>
          <span style={{ fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.25em", color: "#999" }}>05</span>
          <div>
            <p style={{ margin: 0, fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", color: BLACK }}>Contact</p>
            <p style={{ margin: "0.4rem 0 0", fontSize: "0.75rem", color: GRAY }}>Let's connect</p>
          </div>
        </div>
      )}

      {/* CONTENT */}
      <div style={{ width: "100%" }}>

        {/* HERO TEXT */}
        <div style={{ marginBottom: isMobile ? "3rem" : "7rem" }}>
          <h2
            style={{
              margin: 0,
              fontSize: isMobile ? "clamp(2.5rem, 12vw, 4rem)" : "clamp(4rem, 8vw, 8rem)",
              lineHeight: "0.92",
              letterSpacing: "-0.05em",
              fontWeight: "900",
              color: BLACK,
            }}
          >
            Let's build
            <br />
            something
            <br />
            meaningful
            <br />
            together.
          </h2>

          <p
            style={{
              marginTop: "2rem",
              marginBottom: 0,
              maxWidth: "600px",
              fontSize: isMobile ? "0.9rem" : "1rem",
              lineHeight: "2",
              color: "#444",
              fontWeight: "300",
            }}
          >
            Currently available for freelance projects,
            internships, collaborations and creative opportunities.
          </p>
        </div>

        {/* CONTACT LIST */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          {contacts.map((item, index) => (
            <a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "grid",
                gridTemplateColumns: isMobile ? "1fr auto" : "180px 1fr auto",
                alignItems: "center",
                gap: isMobile ? "0.5rem 1rem" : "2rem",
                padding: isMobile ? "1.75rem 0" : "2.5rem 0",
                borderTop: "1px solid #EAEAEA",
                textDecoration: "none",
                color: BLACK,
                transition: "all .2s ease",
              }}
            >
              <span
                style={{
                  fontSize: "0.75rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "#999",
                  fontWeight: "700",
                  gridColumn: isMobile ? "1 / -1" : "auto",
                }}
              >
                {item.label}
              </span>

              <span
                style={{
                  fontSize: isMobile ? "clamp(1rem, 4.5vw, 1.4rem)" : "clamp(1.5rem, 3vw, 2.2rem)",
                  fontWeight: "900",
                  letterSpacing: "-0.03em",
                  color: BLACK,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: isMobile ? "nowrap" : "normal",
                }}
              >
                {item.value}
              </span>

              <span style={{ fontSize: isMobile ? "1.1rem" : "1.4rem", color: BLACK }}>
                ↗
              </span>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}