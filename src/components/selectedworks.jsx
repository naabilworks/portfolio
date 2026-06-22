import { useState, useEffect, useRef } from "react";
import CafeImg from "../assets/cafe.jpeg";
import DiagramImg from "../assets/diagram.jpeg";

// Import Google Font DM Serif Display
const fontLink = document.createElement("link");
fontLink.href = "https://fonts.googleapis.com/css2?family=DM+Serif+Display&display=swap";
fontLink.rel = "stylesheet";
document.head.appendChild(fontLink);

const projects = [
  {
    num: "01",
    title: "Cafe Management",
    type: "SaaS · Web App",
    tags: ["React", "Vite", "Tailwind"],
    year: "2026",
    link: "https://saasdashboardbrewcafe.vercel.app/",
    image: CafeImg,
    hasDetail: true,
    detail: {
      headline: "A modern café management dashboard built for clarity and speed.",
      description:
        "Brew Dashboard is a SaaS-style analytics and management interface for café operators. It brings together real-time revenue tracking, order management, and product performance into a single, clean interface — designed to reduce cognitive load for busy café owners.",
      highlights: [
        "Interactive revenue charts with Recharts",
        "Fully responsive across desktop, tablet, and mobile",
        "Dark/light mode ready color system with Tailwind",
        "Deployed on Vercel with CI/CD from GitHub",
      ],
      role: "Solo · Design & Development",
      duration: "2 weeks",
    },
  },
  {
    num: "02",
    title: "Cafe Website",
    type: "Web · Brand Identity",
    tags: ["React", "Vite", "Tailwind", "Vercel"],
    year: "2026",
    link: "https://diagramcoffee.vercel.app/",
    // --- REVISI: Gambar dipaksa menjadi rasio 16:9 melalui parameter URL ---
    image: DiagramImg,
    hasDetail: true,
    detail: {
      headline: "A fully responsive and artisanal coffee brand website.",
      description:
        "Built as a digital storefront for a specialty coffee roastery, this website combines elegant typography with a seamless user experience. It showcases the brand's philosophy, menu, gallery, and location — all wrapped in a warm, premium aesthetic.",
      highlights: [
        "Custom font pairing (Script + Sans-Bold) for a premium feel",
        "Smooth scroll animations & IntersectionObserver triggers",
        "Interactive menu grid and responsive masonry gallery layout",
        "Deployed on Vercel with continuous integration",
      ],
      role: "Solo · Design & Development",
      duration: "1 week",
    },
  },
  {
    num: "03",
    title: "Portfolio Website",
    type: "Web · Design",
    tags: ["React", "Vite", "GSAP"],
    year: "2025",
    link: "https://github.com/naabilworks",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&q=80",
    hasDetail: false,
  },
  {
    num: "04",
    title: "Senja Coffee",
    type: "Brand Identity",
    tags: ["Figma", "Branding"],
    year: "2025",
    link: "https://github.com/naabilworks",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=600&q=80",
    hasDetail: false,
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

// ─── Project Detail Modal ───────────────────────────────────────────────────
const ProjectModal = ({ project, onClose }) => {
  const w = useWindowWidth();
  const isMobile = w < 768;

  // Close on backdrop click
  const handleBackdrop = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  // Close on Escape key
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  if (!project) return null;

  const d = project.detail;

  return (
    <div
      onClick={handleBackdrop}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 10000,
        background: "rgba(10,10,10,0.6)",
        backdropFilter: "blur(6px)",
        WebkitBackdropFilter: "blur(6px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: isMobile ? "1rem" : "2rem",
        animation: "fadeIn 0.25s ease",
      }}
    >
      <style>{`
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(24px) } to { opacity: 1; transform: translateY(0) } }
      `}</style>

      <div
        style={{
          background: "#FAFAFA",
          borderRadius: "16px",
          width: "100%",
          maxWidth: "780px",
          maxHeight: "90vh",
          overflowY: "auto",
          animation: "slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
          position: "relative",
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close"
          style={{
            position: "absolute",
            top: "1.25rem",
            right: "1.25rem",
            zIndex: 10,
            background: "#F0F0F0",
            border: "none",
            borderRadius: "50%",
            width: "36px",
            height: "36px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1rem",
            color: "#555",
            transition: "background 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "#E0E0E0")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "#F0F0F0")}
        >
          ✕
        </button>

        {/* Hero Image — rasio 16:9 penuh, TIDAK TERPOTONG */}
        <div
          style={{
            width: "100%",
            position: "relative",
            paddingTop: "56.25%", /* 16:9 = 9/16 * 100 */
            borderRadius: "16px 16px 0 0",
            overflow: "hidden",
            background: "#F0F0F0",
          }}
        >
          <img
            src={project.image}
            alt={project.title}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              // --- REVISI: Tetap pakai contain agar gambar 16:9 yang baru tidak terpotong ---
              objectFit: "contain", 
              objectPosition: "center",
              display: "block",
            }}
          />
        </div>

        {/* Content */}
        <div style={{ padding: isMobile ? "1.75rem 1.5rem" : "2.5rem 3rem" }}>
          {/* Type badge */}
          <span
            style={{
              display: "inline-block",
              fontSize: "0.7rem",
              fontWeight: "600",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "#8A8A8A",
              marginBottom: "0.75rem",
            }}
          >
            {project.type}
          </span>

          {/* Title */}
          <h2
            style={{
              margin: "0 0 1rem",
              fontFamily: SERIF,
              fontSize: isMobile ? "2rem" : "clamp(2rem, 5vw, 3rem)",
              fontWeight: "400",
              lineHeight: "1.05",
              letterSpacing: "-0.02em",
              color: "#0A0A0A",
            }}
          >
            {project.title}
          </h2>

          {/* Headline */}
          <p
            style={{
              margin: "0 0 1.5rem",
              fontSize: isMobile ? "1rem" : "1.15rem",
              lineHeight: "1.6",
              color: "#555",
              fontStyle: "italic",
            }}
          >
            {d.headline}
          </p>

          {/* Divider */}
          <div style={{ height: "1px", background: "#E5E5E5", margin: "0 0 1.5rem" }} />

          {/* Description */}
          <p
            style={{
              margin: "0 0 2rem",
              fontSize: "0.95rem",
              lineHeight: "1.8",
              color: "#444",
            }}
          >
            {d.description}
          </p>

          {/* Meta row */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr 1fr" : "1fr 1fr 1fr",
              gap: "1.25rem",
              marginBottom: "2rem",
            }}
          >
            <div>
              <p style={{ margin: "0 0 0.25rem", fontSize: "0.7rem", fontWeight: "700", letterSpacing: "0.15em", textTransform: "uppercase", color: "#A0A0A0" }}>
                Role
              </p>
              <p style={{ margin: 0, fontSize: "0.88rem", color: "#0A0A0A", fontWeight: "500" }}>
                {d.role}
              </p>
            </div>
            <div>
              <p style={{ margin: "0 0 0.25rem", fontSize: "0.7rem", fontWeight: "700", letterSpacing: "0.15em", textTransform: "uppercase", color: "#A0A0A0" }}>
                Year
              </p>
              <p style={{ margin: 0, fontSize: "0.88rem", color: "#0A0A0A", fontWeight: "500" }}>
                {project.year}
              </p>
            </div>
            <div>
              <p style={{ margin: "0 0 0.25rem", fontSize: "0.7rem", fontWeight: "700", letterSpacing: "0.15em", textTransform: "uppercase", color: "#A0A0A0" }}>
                Duration
              </p>
              <p style={{ margin: 0, fontSize: "0.88rem", color: "#0A0A0A", fontWeight: "500" }}>
                {d.duration}
              </p>
            </div>
          </div>

          {/* Highlights */}
          <div style={{ marginBottom: "2rem" }}>
            <p style={{ margin: "0 0 0.75rem", fontSize: "0.7rem", fontWeight: "700", letterSpacing: "0.15em", textTransform: "uppercase", color: "#A0A0A0" }}>
              Highlights
            </p>
            <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {d.highlights.map((h, i) => (
                <li
                  key={i}
                  style={{ display: "flex", alignItems: "flex-start", gap: "0.6rem", fontSize: "0.9rem", color: "#333", lineHeight: "1.5" }}
                >
                  <span style={{ marginTop: "0.3rem", width: "5px", height: "5px", borderRadius: "50%", background: "#0A0A0A", flexShrink: 0 }} />
                  {h}
                </li>
              ))}
            </ul>
          </div>

          {/* Tags */}
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "2rem" }}>
            {project.tags.map((tag, i) => (
              <span
                key={i}
                style={{
                  fontSize: "0.7rem",
                  fontWeight: "500",
                  padding: "6px 14px",
                  borderRadius: "100px",
                  background: "#F0F0F0",
                  color: "#555",
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* CTA */}
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.85rem 2rem",
              background: "#0A0A0A",
              color: "#FAFAFA",
              textDecoration: "none",
              borderRadius: "100px",
              fontSize: "0.85rem",
              fontWeight: "600",
              letterSpacing: "0.05em",
              transition: "background 0.2s, transform 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#333";
              e.currentTarget.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#0A0A0A";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            View Project
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M2.5 7H11.5M11.5 7L7.5 3M11.5 7L7.5 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
};

// ─── Main Component ─────────────────────────────────────────────────────────
const SelectedWorks = () => {
  const [hovered, setHovered]         = useState(null);
  const [activeModal, setActiveModal] = useState(null); // index of project in modal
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

  const handleProjectClick = (e, project, index) => {
    // Jika project punya detail page → buka modal, jangan navigasi
    if (project.hasDetail) {
      e.preventDefault();
      setActiveModal(index);
    }
    // Jika tidak punya detail → biarkan <a> tag bekerja normal (buka link)
  };

  const T = "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)";

  return (
    <>
      {/* Hover follow image (desktop only) */}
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

      {/* Modal */}
      {activeModal !== null && (
        <ProjectModal
          project={projects[activeModal]}
          onClose={() => setActiveModal(null)}
        />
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
        {/* Sidebar label */}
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
          {/* Heading */}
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
                  onClick={(e) => handleProjectClick(e, p, i)}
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
                  {/* Number */}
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
                    {/* Title + type */}
                    <div
                      style={{
                        flex: isMobile ? "none" : "1 1 300px",
                        transition: T,
                        transform: isHovered ? "translateX(15px)" : "translateX(0)",
                      }}
                    >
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

                    {/* Tags + year */}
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

                    {/* Year (desktop) + arrow indicator untuk project ber-detail */}
                    {!isMobile && (
                      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", width: "auto" }}>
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
                        {p.hasDetail && (
                          <span
                            style={{
                              fontSize: "0.75rem",
                              fontWeight: "600",
                              letterSpacing: "0.08em",
                              textTransform: "uppercase",
                              color: "#FAFAFA",
                              background: "#0A0A0A",
                              padding: "4px 10px",
                              borderRadius: "100px",
                              opacity: isHovered ? 1 : 0,
                              transition: T,
                              whiteSpace: "nowrap",
                            }}
                          >
                            View details →
                          </span>
                        )}
                      </div>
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