import { useState, useEffect, useRef } from "react";

const projects = [
  {
    num: "01",
    title: "ShiftMate Café",
    type: "Mobile App",
    tags: ["Flutter", "SQLite", "Dart"],
    year: "2024",
    link: "https://github.com/resourcevisual",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&q=80",
  },
  {
    num: "02",
    title: "Kasirin POS",
    type: "SaaS · Mobile App",
    tags: ["Flutter", "UI/UX", "Figma"],
    year: "2024",
    link: "https://github.com/resourcevisual",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80",
  },
  {
    num: "03",
    title: "Portfolio Website",
    type: "Web · Design",
    tags: ["React", "Vite", "GSAP"],
    year: "2025",
    link: "https://github.com/resourcevisual",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&q=80",
  },
  {
    num: "04",
    title: "Senja Coffee",
    type: "Brand Identity",
    tags: ["Figma", "Branding"],
    year: "2024",
    link: "https://github.com/naabilworks",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80",
  },
];

const SelectedWorks = () => {
  const [hovered, setHovered] = useState(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const curPos = useRef({ x: 0, y: 0 });
  const rafRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const startFollow = () => {
    if (rafRef.current) return;
    const loop = () => {
      // Smooth interpolation (Lerp) untuk efek pergerakan gambar yang halus
      curPos.current.x += (mousePos.current.x - curPos.current.x) * 0.1;
      curPos.current.y += (mousePos.current.y - curPos.current.y) * 0.1;
      
      if (imgRef.current) {
        imgRef.current.style.left = `${curPos.current.x + 30}px`;
        imgRef.current.style.top = `${curPos.current.y - 110}px`;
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

  return (
    <>
      {/* Floating Image Preview Wrapper */}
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

      {/* Main Section */}
      <section
        style={{
          minHeight: "100vh",
          display: "grid",
          gridTemplateColumns: "240px 1fr",
          gap: "4rem",
          padding: "8rem 4rem",
          background: "#FAFAFA",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        }}
      >
        {/* Sticky Left Sidebar */}
        <div
          style={{
            position: "sticky",
            top: "4rem",
            height: "fit-content",
            display: "flex",
            flexDirection: "column",
            gap: "1.5rem",
          }}
        >
          <span style={{ fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.25em", color: "#A0A0A0" }}>02</span>
          <div>
            <p style={{ margin: 0, fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.18em", textTransform: "uppercase", color: "#0A0A0A" }}>Selected Works</p>
            <p style={{ margin: "0.4rem 0 0", fontSize: "0.75rem", color: "#8A8A8A" }}>Featured Projects</p>
          </div>
        </div>

        {/* Right Content Area */}
        <div style={{ width: "100%" }}>
          <h2
            style={{
              margin: 0,
              marginBottom: "6rem",
              fontSize: "clamp(3.5rem, 7vw, 6.5rem)",
              lineHeight: "0.95",
              letterSpacing: "-0.04em",
              fontWeight: "800",
              color: "#0A0A0A",
            }}
          >
            Things I've<br />
            built &amp;<br />
            designed.
          </h2>

          {/* Projects Container List */}
          <div
            style={{ display: "flex", flexDirection: "column", borderTop: "1px solid #E5E5E5" }}
            onMouseLeave={() => { setHovered(null); stopFollow(); }}
          >
            {projects.map((p, i) => {
              const isHovered = hovered === i;
              const isOtherHovered = hovered !== null && hovered !== i;
              const T = "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)";

              return (
                <a
                  key={i}
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    padding: "3.5rem 0",
                    borderBottom: "1px solid #E5E5E5",
                    textDecoration: "none",
                    cursor: "pointer",
                    transition: T,
                    opacity: isOtherHovered ? 0.3 : 1,
                  }}
                  onMouseEnter={() => { setHovered(i); startFollow(); }}
                >
                  {/* Project Index Number */}
                  <span
                    style={{
                      fontSize: "clamp(2rem, 4vw, 3.5rem)",
                      fontWeight: "800",
                      lineHeight: "1",
                      width: "80px",
                      flexShrink: 0,
                      transition: T,
                      color: isHovered ? "#0A0A0A" : "#E0E0E0",
                    }}
                  >
                    {p.num}
                  </span>

                  {/* Dynamic Info Wrapper */}
                  <div style={{ flex: 1, display: "flex", flexWrap: "wrap", alignItems: "center", gap: "2rem" }}>
                    
                    {/* Title & Type */}
                    <div style={{ flex: "1 1 300px", transition: T, transform: isHovered ? "translateX(15px)" : "translateX(0)" }}>
                      <h3
                        style={{
                          margin: 0,
                          fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
                          fontWeight: "800",
                          lineHeight: "1.1",
                          letterSpacing: "-0.03em",
                          color: isHovered ? "#0A0A0A" : "#2C2C2C",
                          transition: T,
                        }}
                      >
                        {p.title}
                      </h3>
                      <span style={{ display: "block", marginTop: "0.5rem", fontSize: "0.85rem", color: "#8A8A8A" }}>
                        {p.type}
                      </span>
                    </div>

                    {/* Tech Tags */}
                    <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", flex: "1 1 200px" }}>
                      {p.tags.map((tag, index) => (
                        <span
                          key={index}
                          style={{
                            fontSize: "0.75rem",
                            fontWeight: "500",
                            padding: "6px 14px",
                            borderRadius: "100px",
                            background: isHovered ? "#0A0A0A" : "#F0F0F0",
                            color: isHovered ? "#FFFFFF" : "#555555",
                            transition: T,
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Project Year */}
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