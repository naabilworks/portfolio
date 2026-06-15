import { useState, useEffect } from "react";

const capabilities = [
  {
    category: "Design",
    skills: ["UI Design", "UX Design", "Wireframing", "Prototyping", "Design Systems"],
  },
  {
    category: "Development",
    skills: ["Flutter", "React", "JavaScript", "Laravel", "REST API"],
  },
  {
    category: "Tools",
    skills: ["Figma", "VS Code", "Git", "MySQL", "Postman"],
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

const Skills = () => {
  const w        = useWindowWidth();
  const isMobile = w < 768;
  const isTablet = w >= 768 && w < 1024;

  const BLACK = "#0A0A0A";
  const GRAY  = "#8A8A8A";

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
          <span style={{ fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.25em", color: "#999" }}>03</span>
          <p style={{ margin: 0, fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", color: BLACK }}>Capabilities</p>
        </div>
      ) : (
        // ✅ FIX: hapus position sticky & top, sidebar diam di atas
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", alignSelf: "start" }}>
          <span style={{ fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.25em", color: "#999" }}>03</span>
          <div>
            <p style={{ margin: 0, fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", color: BLACK }}>Capabilities</p>
            <p style={{ margin: "0.4rem 0 0", fontSize: "0.75rem", color: GRAY }}>What I work with</p>
          </div>
        </div>
      )}

      {/* CONTENT */}
      <div style={{ width: "100%" }}>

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
            Design,
            <br />
            develop,
            <br />
            deliver.
          </h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {capabilities.map((item, index) => (
            <div
              key={index}
              style={{
                display: "grid",
                gridTemplateColumns: isMobile ? "1fr" : isTablet ? "180px 1fr" : "280px 1fr",
                gap: isMobile ? "1rem" : "2rem",
                padding: isMobile ? "2rem 0" : "3rem 0",
                borderTop: "1px solid #EAEAEA",
              }}
            >
              {/* LEFT */}
              <div style={{ display: "flex", flexDirection: isMobile ? "row" : "column", alignItems: isMobile ? "center" : "flex-start", gap: isMobile ? "1rem" : "0.8rem" }}>
                <span style={{ fontSize: "0.75rem", letterSpacing: "0.18em", color: "#999", fontWeight: "700" }}>
                  0{index + 1}
                </span>
                <h3
                  style={{
                    margin: 0,
                    fontSize: isMobile ? "1.5rem" : "2rem",
                    lineHeight: "1",
                    letterSpacing: "-0.04em",
                    fontWeight: "900",
                    color: BLACK,
                  }}
                >
                  {item.category}
                </h3>
              </div>

              {/* RIGHT */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", alignContent: "center" }}>
                {item.skills.map((skill, i) => (
                  <span
                    key={i}
                    style={{
                      padding: isMobile ? "0.5rem 0.75rem" : "0.75rem 1rem",
                      border: "1px solid #E5E5E5",
                      fontSize: isMobile ? "0.78rem" : "0.85rem",
                      color: "#444",
                      letterSpacing: "0.04em",
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;