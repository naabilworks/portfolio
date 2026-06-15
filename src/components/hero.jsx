// FONT SETUP: Tambahkan ini di index.html <head>:
// <link rel="preconnect" href="https://fonts.googleapis.com" />
// <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
// <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,700;0,9..40,900;1,9..40,600&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />
// GSAP: npm install gsap

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

// ── HOOK: deteksi lebar layar ──────────────────────────────────────
const useWindowWidth = () => {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const fn = () => setWidth(window.innerWidth);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return width;
};

const Hero = () => {
  const nameRef    = useRef(null);
  const sectionRef = useRef(null);
  const isMobile   = useWindowWidth() < 768;

  // ── FIX 1: 100vh rusak di iOS Safari ──────────────────────────
  // Pakai CSS dvh (dynamic viewport height) + JS fallback
  useEffect(() => {
    const setVh = () => {
      const vh = window.innerHeight * 0.01;
      document.documentElement.style.setProperty("--vh", `${vh}px`);
    };
    setVh();
    window.addEventListener("resize", setVh);
    return () => window.removeEventListener("resize", setVh);
  }, []);

  // ── AUTO-FIT LEBAR NAMA ────────────────────────────────────────
  useEffect(() => {
    const fitName = () => {
      const el = nameRef.current;
      if (!el) return;
      const hero = el.closest("section");
      // padding kiri + kanan (lebih kecil di mobile)
      const pad = isMobile ? 48 : 96;
      const availableWidth = hero.clientWidth - pad;
      let size = 300;
      el.style.fontSize = size + "px";
      while (el.scrollWidth > availableWidth && size > 10) {
        size -= 0.5;
        el.style.fontSize = size + "px";
      }
    };
    document.fonts.ready.then(fitName);
    window.addEventListener("resize", fitName);
    return () => window.removeEventListener("resize", fitName);
  }, [isMobile]);

  // ── GSAP ANIMATION (tidak berubah) ────────────────────────────
  useEffect(() => {
    const nameEl = nameRef.current;
    if (!nameEl) return;

    const haEls = sectionRef.current.querySelectorAll(".ha");
    gsap.set(haEls, { opacity: 0 });

    const rawText = nameEl.textContent;
    nameEl.textContent = "";
    nameEl.setAttribute("aria-label", rawText);

    const chars = rawText.split("").map((char) => {
      const span = document.createElement("span");
      span.textContent = char === " " ? "\u00A0" : char;
      span.style.cssText = `display: inline-block; will-change: transform, opacity;`;
      nameEl.appendChild(span);
      return span;
    });

    gsap.set(chars, { opacity: 0, y: 70, rotation: 9, transformOrigin: "bottom left" });

    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.to(chars, { opacity: 1, y: 0, rotation: 0, duration: 0.75, stagger: { each: 0.055, ease: "power2.inOut" } });
    tl.to(chars, { y: -8, duration: 0.18, stagger: { each: 0.03, from: "start" }, ease: "power2.out" }, "-=0.1");
    tl.to(chars, { y: 0, duration: 0.28, stagger: { each: 0.03, from: "start" }, ease: "bounce.out" });
    tl.to(haEls, { opacity: 1, y: 0, duration: 0.55, stagger: 0.1, ease: "power3.out" }, "-=0.2");

    return () => tl.kill();
  }, []);

  // ── STYLES (responsif berdasarkan isMobile) ────────────────────
  const s = getStyles(isMobile);

  return (
    <section style={s.hero} ref={sectionRef}>

      {/* TOP */}
      <div style={s.top} className="ha">
        <div>
          <p style={s.sm}>Bandung, Indonesia</p>
          <p style={s.bd}>Portfolio 2026</p>
          <p style={s.sm}>Naabil Maulana</p>
        </div>
        <div style={s.statusWrap}>
          <span style={s.dot} />
          <span style={s.avail}>Available for work</span>
        </div>
      </div>

      <div style={{ flex: 1 }} />

      {/* ROLES BAR — di mobile stack vertikal */}
      <div style={s.rolesBar} className="ha">
        <div style={s.roles}>
          <span style={s.role}>UI/UX Designer</span>
          <span style={s.slash}>/</span>
          <span style={s.role}>Flutter Dev</span>
          <span style={s.slash}>/</span>
          <span style={s.role}>Frontend Dev</span>
        </div>
        {/* Sembunyikan contact group di mobile biar tidak numpuk */}
        {!isMobile && (
          <div style={s.contactGroup}>
            <span style={s.contact}>Bandung · SG · AU</span>
            <span style={s.contactMid}>·</span>
            <span style={s.contact}>Open to Opportunities</span>
          </div>
        )}
      </div>

      {/* DIVIDER */}
      <div style={s.divider} className="ha" />

      {/* NAMA RAKSASA */}
      <h1 style={s.bigName} ref={nameRef} aria-label="Naabil Maulana">
        Naabil Maulana
      </h1>

      {/* FOOTER — stack vertikal di mobile */}
      <div style={s.footer} className="ha">
        <span style={s.footerTxt}>© 2026 Naabil Maulana</span>
        {!isMobile && (
          <span style={s.footerTxt}>Information Systems · Telkom University</span>
        )}
      </div>

    </section>
  );
};

// ── CONSTANTS ─────────────────────────────────────────────────────
const SANS = "'DM Sans', 'Helvetica Neue', Arial, sans-serif";
const MONO = "'DM Mono', monospace";
const BLK  = "#0A0A0A";
const GRAY = "#6B6B6B";
const PINK = "#FF4D7E";

// ── STYLES FUNCTION (responsif) ───────────────────────────────────
const getStyles = (isMobile) => ({
  hero: {
    backgroundColor: "#FFFFFF",
    // FIX: pakai CSS variable --vh sebagai fallback untuk iOS Safari
    // dvh = dynamic viewport height (support browser modern)
    height: "calc(var(--vh, 1vh) * 100)",
    minHeight: "-webkit-fill-available", // fallback iOS lama
    display: "flex",
    flexDirection: "column",
    // FIX: padding lebih kecil di mobile
    padding: isMobile ? "1.25rem 1.5rem" : "2rem 3rem",
    fontFamily: SANS,
    boxSizing: "border-box",
    overflow: "hidden",
  },

  top: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  sm: { margin: 0, fontSize: isMobile ? "0.65rem" : "0.72rem", color: GRAY, lineHeight: "1.65" },
  bd: { margin: 0, fontSize: isMobile ? "0.65rem" : "0.72rem", fontWeight: "700", color: BLK, lineHeight: "1.65" },
  statusWrap: { display: "flex", alignItems: "center", gap: "0.45rem" },
  dot: {
    display: "inline-block",
    width: "7px", height: "7px",
    borderRadius: "50%",
    backgroundColor: PINK,
  },
  avail: {
    fontSize: isMobile ? "0.6rem" : "0.68rem",
    color: PINK,
    fontWeight: "600",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    fontFamily: MONO,
  },

  rolesBar: {
    display: "flex",
    // FIX: di mobile stack ke bawah
    flexDirection: isMobile ? "column" : "row",
    justifyContent: "space-between",
    alignItems: isMobile ? "flex-start" : "center",
    gap: isMobile ? "0.3rem" : "0",
    marginBottom: "0.6rem",
  },
  roles: {
    display: "flex",
    alignItems: "center",
    flexWrap: "wrap", // FIX: biar tidak overflow kalau layar kecil
    gap: "0.4rem",
  },
  role:  { fontSize: isMobile ? "0.72rem" : "0.82rem", color: BLK },
  slash: { fontSize: isMobile ? "0.72rem" : "0.82rem", color: PINK },
  contactGroup: { display: "flex", alignItems: "center", gap: "0.5rem" },
  contact:    { fontSize: "0.82rem", color: GRAY },
  contactMid: { fontSize: "0.82rem", color: "#D0D0D0" },

  divider: {
    width: "100%", height: "1px",
    backgroundColor: BLK,
    marginBottom: 0,
  },

  bigName: {
    margin: "0 0 0.5rem 0",
    padding: 0,
    fontWeight: "900",
    color: BLK,
    lineHeight: "1",
    letterSpacing: "-0.02em",
    fontFamily: SANS,
    whiteSpace: "nowrap",
    display: "block",
    overflow: "hidden",
  },

  footer: {
    display: "flex",
    justifyContent: isMobile ? "center" : "space-between",
    alignItems: "center",
    borderTop: "1px solid #E8E8E8",
    padding: "0.8rem 0",
    marginTop: "auto",
  },
  footerTxt: { fontSize: "0.68rem", color: "#AAAAAA", fontFamily: MONO },
});

export default Hero;