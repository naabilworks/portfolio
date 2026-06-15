import { useState, useEffect } from "react";

const experiences = [
  {
    year: "2025",
    title: "Portfolio Website",
    role: "Personal Project",
    description:
      "Designed and developed a portfolio website using React, Vite, GSAP and Swiss editorial design principles.",
  },
  {
    year: "2025",
    title: "ShiftMate Café",
    role: "Mobile Application Project",
    description:
      "Built a workforce and shift management application using Flutter and SQLite for academic and operational use.",
  },
  {
    year: "2024",
    title: "Food Ordering System",
    role: "Web Development Project",
    description:
      "Developed a restaurant ordering platform with Laravel, MySQL and responsive frontend implementation.",
  },
  {
    year: "2024",
    title: "Brand Identity Exploration",
    role: "Design Project",
    description:
      "Created visual identities, logo systems, typography studies and branding concepts for various creative projects.",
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

export default function Experience() {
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
          <span style={{ fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.25em", color: "#999" }}>04</span>
          <p style={{ margin: 0, fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", color: BLACK }}>Experience</p>
        </div>
      ) : (
        // ✅ FIX: hapus position sticky & top, sidebar diam di atas
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", alignSelf: "start" }}>
          <span style={{ fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.25em", color: "#999" }}>04</span>
          <div>
            <p style={{ margin: 0, fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", color: BLACK }}>Experience</p>
            <p style={{ margin: "0.4rem 0 0", fontSize: "0.75rem", color: GRAY }}>Projects & Learning Journey</p>
          </div>
        </div>
      )}

      {/* CONTENT */}
      <div style={{ width: "100%" }}>

        {/* TITLE */}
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
            Building products,
            <br />
            learning through
            <br />
            real projects.
          </h2>
        </div>

        {/* LIST */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          {experiences.map((exp, index) => (
            <div
              key={index}
              style={{
                display: "grid",
                gridTemplateColumns: isMobile ? "1fr" : isTablet ? "100px 1fr" : "120px 320px 1fr",
                gap: isMobile ? "0.75rem" : "2rem",
                padding: isMobile ? "2rem 0" : "3rem 0",
                borderTop: "1px solid #EAEAEA",
              }}
            >
              {/* YEAR */}
              <div>
                <span
                  style={{
                    fontSize: "0.8rem",
                    letterSpacing: "0.18em",
                    color: "#999",
                    fontWeight: "700",
                  }}
                >
                  {exp.year}
                </span>
              </div>

              {/* TITLE + ROLE */}
              <div style={{ marginBottom: isMobile ? "0.5rem" : "0" }}>
                <h3
                  style={{
                    margin: 0,
                    fontSize: isMobile ? "1.4rem" : "2rem",
                    lineHeight: "1",
                    letterSpacing: "-0.04em",
                    fontWeight: "900",
                    color: BLACK,
                  }}
                >
                  {exp.title}
                </h3>
                <p
                  style={{
                    marginTop: "0.6rem",
                    marginBottom: 0,
                    fontSize: "0.8rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.16em",
                    color: "#999",
                  }}
                >
                  {exp.role}
                </p>
              </div>

              {/* DESC */}
              <p
                style={{
                  margin: 0,
                  maxWidth: "550px",
                  fontSize: isMobile ? "0.9rem" : "1rem",
                  lineHeight: "1.9",
                  color: "#444",
                  fontWeight: "300",
                }}
              >
                {exp.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}