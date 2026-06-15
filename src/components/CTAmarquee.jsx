import { useEffect, useRef } from "react";
import gsap from "gsap";

const items = [
  "LET'S BUILD SOMETHING MEANINGFUL",
  "AVAILABLE FOR INTERNSHIP",
  "OPEN FOR FREELANCE",
  "OPEN TO COLLABORATION",
];

export default function CTAMarquee() {
  const trackRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      trackRef.current,
      {
        opacity: 0,
        y: 40,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
      }
    );
  }, []);

  const repeated = [...items, ...items, ...items];

  return (
    <>
      <style>{`
        @keyframes marqueeCTA {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }

        .cta-marquee-track {
          display: flex;
          width: max-content;
          animation: marqueeCTA 18s linear infinite;
        }

        .cta-marquee-track:hover {
          animation-play-state: paused;
        }
      `}</style>

      <section style={s.section}>
        <div
          ref={trackRef}
          className="cta-marquee-track"
        >
          {repeated.map((item, i) => (
            <div key={i} style={s.item}>
              <span style={s.text}>{item}</span>
              <span style={s.star}>✦</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

const s = {
  section: {
    background: "#0A0A0A",
    overflow: "hidden",
    padding: "2rem 0",
    borderTop: "1px solid rgba(255,255,255,0.08)",
  },

  item: {
    display: "flex",
    alignItems: "center",
    gap: "2rem",
    padding: "0 2rem",
    whiteSpace: "nowrap",
  },

  text: {
    fontSize: "clamp(2rem,4vw,4rem)",
    fontWeight: "900",
    letterSpacing: "-0.04em",
    color: "#FF4D7E",
    lineHeight: 1,
  },

  star: {
    color: "#666",
    fontSize: "1.5rem",
  },
};