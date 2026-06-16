import { useState, useEffect, useRef } from "react";
import BrewImg from "../assets/Brew.jpeg";

// ✅ Import Google Font DM Serif Display
const fontLink = document.createElement("link");
fontLink.href = "https://fonts.googleapis.com/css2?family=DM+Serif+Display&display=swap";
fontLink.rel = "stylesheet";
document.head.appendChild(fontLink);

const projects = [
  {
  num: "01",
  title: "Brew Dashboard",
  type: "SaaS · Web App",
  tags: ["React", "Vite", "Tailwind"],
  year: "2026",
  link: "https://saasdashboardbrewcafe.vercel.app/",
  image: BrewImg, // ← pakai variable import
},
  {
    num: "02",
    title: "Kasirin POS",
    type: "SaaS · Mobile App",
    tags: ["Flutter", "UI/UX", "Figma"],
    year: "2026",
    link: "https://github.com/naabilworks",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80",
  },
  {
    num: "03",
    title: "Portfolio Website",
    type: "Web · Design",
    tags: ["React", "Vite", "GSAP"],
    year: "2025",
    link: "https://github.com/naabilworks",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&q=80",
  },
  {
    num: "04",
    title: "Senja Coffee",
    type: "Brand Identity",
    tags: ["Figma", "Branding"],
    year: "2025",
    link: "https://github.com/naabilworks",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80",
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

const SERIF = "'DM Serif Display', Georgia, serif";

const SelectedWorks = () => {
  const [hovered, setHovered] = useState(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const curPos   = useRef({ x: 0, y: 0 });
  const rafRef   = useRef(null);
  const imgRef   = useRef(null);

  const w        = useWindowWidth();
  const isMobile = w < 768;
  const isTablet = w >= 768 && w < 1024;

  useEffect(() => {
    if (isMobile) return;
    const handleMouseMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isMobile]);

  const startFollow = () => {
    if (isMobile || rafRef.current) return;
    const loop = () => {
      curPos.current.x += (mousePos.current.x - curPos.current.x) * 0.1;
      curPos.current.y += (mousePos.current.y - curPos.current.y) * 0.1;
      if (imgRef.current) {
        imgRef.current.style.left = `${curPos.current.x + 30}px`;
        imgRef.current.style.top  = `${curPos.current.y - 110}px`;
      }
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
  };

  const stopFollow = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  const T = "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)";

  return (
    <>
      {!isMobile && (
        <div
          ref={imgRef}
          style={{
            position: "fixed",
            pointerEvents: "none",
            zIndex: 9999,
            width: "320px",
            height: "210px",
            borderRadius: "8px",
            overflow: "hidden",
            transition: "opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1), transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
            boxShadow: "0 30px 60px rgba(0,0,0,0.2), 0 10px 25px rgba(0,0,0,0.1)",
            opacity: hovered !== null ? 1 : 0,
            transform: hovered !== null ? "rotate(3deg) scale(1)" : "rotate(0deg) scale(0.8)",
          }}
        >
          {hovered !== null && (
            <img
              src={projects[hovered].image}
              alt={projects[hovered].title}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
          )}
        </div>
      )}

      <section
        style={{
          minHeight: "calc(var(--vh, 1vh) * 100)",
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : isTablet ? "160px 1fr" : "240px 1fr",
          alignItems: "start",
          gap: isMobile ? "0" : "4rem",
          padding: isMobile ? "4rem 1.5rem" : isTablet ? "6rem 2rem" : "8rem 4rem",
          background: "#FAFAFA",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        }}
      >
        {isMobile ? (
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2.5rem" }}>
            <span style={{ fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.25em", color: "#A0A0A0" }}>02</span>
            <p style={{ margin: 0, fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", color: "#0A0A0A" }}>Selected Works</p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", alignSelf: "start" }}>
            <span style={{ fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.25em", color: "#A0A0A0" }}>02</span>
            <div>
              <p style={{ margin: 0, fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", color: "#0A0A0A" }}>Selected Works</p>
              <p style={{ margin: "0.4rem 0 0", fontSize: "0.75rem", color: "#8A8A8A" }}>Featured Projects</p>
            </div>
          </div>
        )}

        <div style={{ width: "100%" }}>
          {/* ✅ Heading pakai DM Serif Display seperti di About */}
          <h2
            style={{
              margin: 0,
              marginBottom: isMobile ? "3rem" : "6rem",
              fontFamily: SERIF,
              fontSize: isMobile ? "clamp(2.5rem, 12vw, 4rem)" : "clamp(4rem, 8vw, 8rem)",
              lineHeight: "0.92",
              letterSpacing: "-0.02em",
              fontWeight: "400",
              color: "#0A0A0A",
            }}
          >
            Things I've<br />
            built &amp;<br />
            designed.
          </h2>

          <div
            style={{ display: "flex", flexDirection: "column", borderTop: "1px solid #E5E5E5" }}
            onMouseLeave={() => { setHovered(null); stopFollow(); }}
          >
            {projects.map((p, i) => {
              const isHovered      = !isMobile && hovered === i;
              const isOtherHovered = !isMobile && hovered !== null && hovered !== i;

              return (
                <a
                  key={i}
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    alignItems: isMobile ? "flex-start" : "center",
                    padding: isMobile ? "2rem 0" : "3.5rem 0",
                    borderBottom: "1px solid #E5E5E5",
                    textDecoration: "none",
                    cursor: "pointer",
                    transition: T,
                    opacity: isOtherHovered ? 0.3 : 1,
                  }}
                  onMouseEnter={() => { if (!isMobile) { setHovered(i); startFollow(); } }}
                >
                  <span
                    style={{
                      fontSize: isMobile ? "1.2rem" : "clamp(2rem, 4vw, 3.5rem)",
                      fontWeight: "900",
                      lineHeight: "1",
                      width: isMobile ? "44px" : "80px",
                      flexShrink: 0,
                      transition: T,
                      color: isMobile ? "#D0D0D0" : isHovered ? "#0A0A0A" : "#E0E0E0",
                    }}
                  >
                    {p.num}
                  </span>

                  <div
                    style={{
                      flex: 1,
                      display: "flex",
                      flexDirection: isMobile ? "column" : "row",
                      flexWrap: isMobile ? "nowrap" : "wrap",
                      alignItems: isMobile ? "flex-start" : "center",
                      gap: isMobile ? "0.75rem" : "2rem",
                    }}
                  >
                    <div
                      style={{
                        flex: isMobile ? "none" : "1 1 300px",
                        transition: T,
                        transform: isHovered ? "translateX(15px)" : "translateX(0)",
                      }}
                    >
                      {/* ✅ Judul project pakai DM Serif Display */}
                      <h3
                        style={{
                          margin: 0,
                          fontFamily: SERIF,
                          fontSize: isMobile ? "1.4rem" : "clamp(1.75rem, 3.5vw, 2.5rem)",
                          fontWeight: "400",
                          lineHeight: "1.1",
                          letterSpacing: "-0.02em",
                          color: "#0A0A0A",
                          transition: T,
                        }}
                      >
                        {p.title}
                      </h3>
                      <span style={{ display: "block", marginTop: "0.3rem", fontSize: "0.82rem", color: "#8A8A8A" }}>
                        {p.type}
                      </span>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap", flex: isMobile ? "none" : "1 1 200px" }}>
                      {p.tags.map((tag, index) => (
                        <span
                          key={index}
                          style={{
                            fontSize: "0.7rem",
                            fontWeight: "500",
                            padding: isMobile ? "4px 10px" : "6px 14px",
                            borderRadius: "100px",
                            background: isHovered ? "#0A0A0A" : "#F0F0F0",
                            color: isHovered ? "#FFFFFF" : "#555555",
                            transition: T,
                          }}
                        >
                          {tag}
                        </span>
                      ))}

                      {isMobile && (
                        <span style={{ fontSize: "0.82rem", fontWeight: "600", color: "#A0A0A0", marginLeft: "auto" }}>
                          {p.year}
                        </span>
                      )}
                    </div>

                    {!isMobile && (
                      <span
                        style={{
                          fontSize: "1.1rem",
                          fontWeight: "600",
                          color: isHovered ? "#0A0A0A" : "#A0A0A0",
                          width: "60px",
                          textAlign: "right",
                          transition: T,
                        }}
                      >
                        {p.year}
                      </span>
                    )}
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default SelectedWorks;