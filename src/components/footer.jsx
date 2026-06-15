import { useState, useEffect } from "react";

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

export default function Footer() {
  const w        = useWindowWidth();
  const isMobile = w < 768;

  return (
    <footer
      style={{
        background: BLACK,
        padding: isMobile ? "2rem 1.5rem" : "3rem",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "1px",
          background: "rgba(255,255,255,0.08)",
          marginBottom: isMobile ? "2rem" : "3rem",
        }}
      />

      <div
        style={{
          display: "grid",
          // FIX: mobile = 2x2, desktop = 4 kolom
          gridTemplateColumns: isMobile ? "1fr 1fr" : "2fr 2fr 1fr 1fr",
          gap: isMobile ? "2rem 1rem" : "2rem",
          alignItems: "start",
        }}
      >
        {/* NAME — full width di mobile */}
        <div style={{ gridColumn: isMobile ? "1 / -1" : "auto" }}>
          <h3
            style={{
              margin: 0,
              color: "#FFFFFF",
              fontSize: isMobile ? "1.2rem" : "1.5rem",
              fontWeight: "800",
              letterSpacing: "-0.03em",
            }}
          >
            Naabil Maulana
          </h3>
        </div>

        {/* ROLE — full width di mobile */}
        <div style={{ gridColumn: isMobile ? "1 / -1" : "auto" }}>
          <p
            style={{
              margin: 0,
              color: "#D0D0D0",
              fontSize: isMobile ? "0.85rem" : "0.95rem",
              lineHeight: "1.8",
              fontWeight: "400",
            }}
          >
            Creative Developer &
            <br />
            UI/UX Designer
          </p>
        </div>

        {/* LOCATION */}
        <div>
          <p
            style={{
              margin: 0,
              color: "#6B6B6B",
              fontSize: "0.7rem",
              textTransform: "uppercase",
              letterSpacing: "0.18em",
              fontWeight: "700",
            }}
          >
            Location
          </p>
          <p
            style={{
              marginTop: "0.8rem",
              marginBottom: 0,
              color: "#B8B8B8",
              fontSize: "0.85rem",
              lineHeight: "1.8",
            }}
          >
            Bandung,
            <br />
            Indonesia
          </p>
        </div>

        {/* COPYRIGHT */}
        <div style={{ textAlign: isMobile ? "right" : "right" }}>
          <p
            style={{
              margin: 0,
              color: "#6B6B6B",
              fontSize: "0.7rem",
              textTransform: "uppercase",
              letterSpacing: "0.18em",
              fontWeight: "700",
            }}
          >
            Portfolio
          </p>
          <p
            style={{
              marginTop: "0.8rem",
              marginBottom: 0,
              color: "#B8B8B8",
              fontSize: "0.85rem",
              lineHeight: "1.8",
            }}
          >
            © 2025
            <br />
            All Rights Reserved
          </p>
        </div>

      </div>
    </footer>
  );
}