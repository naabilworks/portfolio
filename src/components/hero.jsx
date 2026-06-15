// FONT SETUP: Tambahkan ini di index.html <head>:
// <link rel="preconnect" href="https://fonts.googleapis.com" />
// <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
// <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,700;0,9..40,900;1,9..40,600&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />
// GSAP: npm install gsap  atau  yarn add gsap

import { useEffect, useRef } from "react";
import gsap from "gsap";

const Hero = () => {
  const nameRef    = useRef(null);
  const sectionRef = useRef(null);

  /* ── AUTO-FIT LEBAR ── */
  useEffect(() => {
    const fitName = () => {
      const el = nameRef.current;
      if (!el) return;
      const hero = el.closest("section");
      const availableWidth = hero.clientWidth - 96;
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
  }, []);

  /* ── KINETIC DRAW + ORCHESTRATED REVEAL ── */
  useEffect(() => {
    const nameEl = nameRef.current;
    if (!nameEl) return;

    // Sembunyikan elemen .ha dulu (selain nama)
    const haEls = sectionRef.current.querySelectorAll(".ha");
    gsap.set(haEls, { opacity: 0 });

    // Split teks jadi per huruf — preserve spasi
    const rawText = nameEl.textContent;
    nameEl.textContent = "";
    nameEl.setAttribute("aria-label", rawText); // aksesibilitas

    const chars = rawText.split("").map((char) => {
      const span = document.createElement("span");
      span.textContent = char === " " ? "\u00A0" : char;
      span.style.cssText = `
        display: inline-block;
        will-change: transform, opacity;
      `;
      nameEl.appendChild(span);
      return span;
    });

    // Set posisi awal tiap huruf
    gsap.set(chars, {
      opacity: 0,
      y: 70,
      rotation: 9,
      transformOrigin: "bottom left",
    });

    // Timeline utama
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

    // Kinetic Draw: huruf masuk satu per satu dari kiri
    tl.to(chars, {
      opacity: 1,
      y: 0,
      rotation: 0,
      duration: 0.75,
      stagger: {
        each: 0.055,
        ease: "power2.inOut",
      },
    });

    // Setelah nama selesai: bounce kecil pada seluruh nama
    tl.to(chars, {
      y: -8,
      duration: 0.18,
      stagger: { each: 0.03, from: "start" },
      ease: "power2.out",
    }, "-=0.1");

    tl.to(chars, {
      y: 0,
      duration: 0.28,
      stagger: { each: 0.03, from: "start" },
      ease: "bounce.out",
    });

    // Reveal elemen lain (top, rolesBar, footer, divider)
    tl.to(haEls, {
      opacity: 1,
      y: 0,
      duration: 0.55,
      stagger: 0.1,
      ease: "power3.out",
    }, "-=0.2");

    return () => tl.kill();
  }, []);

  return (
    <section style={s.hero} ref={sectionRef}>

      {/* TOP */}
      <div style={s.top} className="ha">
        <div>
          <p style={s.sm}>Bandung, Indonesia</p>
          <p style={s.bd}>Portfolio 2025</p>
          <p style={s.sm}>Naabil Maulana</p>
        </div>
        <div style={s.statusWrap}>
          <span style={s.dot} />
          <span style={s.avail}>Available for work</span>
        </div>
      </div>

      <div style={{ flex: 1 }} />

      {/* ROLES BAR */}
      <div style={s.rolesBar} className="ha">
        <div style={s.roles}>
          <span style={s.role}>UI/UX Designer</span>
          <span style={s.slash}>/</span>
          <span style={s.role}>Flutter Developer</span>
          <span style={s.slash}>/</span>
          <span style={s.role}>Frontend Dev</span>
        </div>
        <div style={s.contactGroup}>
          <span style={s.contact}>Bandung · SG · AU</span>
          <span style={s.contactMid}>·</span>
          <span style={s.contact}>Open to Opportunities</span>
        </div>
      </div>

      {/* DIVIDER */}
      <div style={s.divider} className="ha" />

      {/* NAMA RAKSASA */}
      <h1 style={s.bigName} ref={nameRef} aria-label="Naabil Maulana">
        Naabil Maulana
      </h1>

      {/* FOOTER */}
      <div style={s.footer} className="ha">
        <span style={s.footerTxt}>© 2025 Naabil Maulana</span>
        <span style={s.footerTxt}>Information Systems · Universitas</span>
      </div>

    </section>
  );
};

const SANS = "'DM Sans', 'Helvetica Neue', Arial, sans-serif";
const MONO = "'DM Mono', monospace";
const BLK  = "#0A0A0A";
const GRAY = "#6B6B6B";
const PINK = "#FF4D7E";

const s = {
  hero: {
    backgroundColor: "#FFFFFF",
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    padding: "2rem 3rem",
    fontFamily: SANS,
    boxSizing: "border-box",
    overflow: "hidden",
  },

  top: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  sm: { margin: 0, fontSize: "0.72rem", color: GRAY, lineHeight: "1.65" },
  bd: { margin: 0, fontSize: "0.72rem", fontWeight: "700", color: BLK, lineHeight: "1.65" },
  statusWrap: { display: "flex", alignItems: "center", gap: "0.45rem" },
  dot: {
    display: "inline-block",
    width: "7px", height: "7px",
    borderRadius: "50%",
    backgroundColor: PINK,
  },
  avail: {
    fontSize: "0.68rem", color: PINK,
    fontWeight: "600", letterSpacing: "0.08em",
    textTransform: "uppercase", fontFamily: MONO,
  },

  rolesBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "0.6rem",
  },
  roles: { display: "flex", alignItems: "center", gap: "0.6rem" },
  role:  { fontSize: "0.82rem", color: BLK },
  slash: { fontSize: "0.82rem", color: PINK },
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
    justifyContent: "space-between",
    alignItems: "center",
    borderTop: "1px solid #E8E8E8",
    padding: "0.8rem 0",
    marginTop: "auto",
  },
  footerTxt: { fontSize: "0.68rem", color: "#AAAAAA", fontFamily: MONO },
};

export default Hero;