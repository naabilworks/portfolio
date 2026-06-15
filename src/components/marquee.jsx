import { useEffect, useRef } from "react";
import gsap from "gsap";

const items = [
  "DESIGNING DIGITAL EXPERIENCES",
  "BUILDING MODERN PRODUCTS",
  "FLUTTER DEVELOPMENT",
  "REACT DEVELOPMENT",
  "DESIGN SYSTEMS",
  "OPEN FOR INTERNSHIP",
  "AVAILABLE FOR WORK",
  "LET'S BUILD SOMETHING GREAT",
];

export default function Marquee() {
  const marqueeRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      marqueeRef.current,
      {
        opacity: 0,
        y: 30,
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
        .marquee {
          width: 100%;
          overflow: hidden;
          background: #0A0A0A;
          position: relative;
          border-top: 1px solid rgba(255,255,255,0.08);
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }

        .marquee::before,
        .marquee::after {
          content: "";
          position: absolute;
          top: 0;
          width: 120px;
          height: 100%;
          z-index: 2;
          pointer-events: none;
        }

        .marquee::before {
          left: 0;
          background: linear-gradient(
            to right,
            #0A0A0A,
            transparent
          );
        }

        .marquee::after {
          right: 0;
          background: linear-gradient(
            to left,
            #0A0A0A,
            transparent
          );
        }

        .marquee-track {
          display: flex;
          width: max-content;
          animation: marqueeScroll 28s linear infinite;
        }

        .marquee:hover .marquee-track {
          animation-play-state: paused;
        }

        @keyframes marqueeScroll {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-33.333%);
          }
        }

        .marquee-item {
          display: flex;
          align-items: center;
          gap: 28px;
          padding: 24px 36px;
          white-space: nowrap;
          flex-shrink: 0;
        }

        .marquee-text {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.95rem;
          font-weight: 900;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #FFFFFF;
          transition: opacity .25s ease;
        }

        .marquee:hover .marquee-text {
          opacity: .85;
        }

        .marquee-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #FF4D7E;
          flex-shrink: 0;
        }

        @media (max-width: 768px) {

          .marquee-item {
            padding: 20px 28px;
            gap: 22px;
          }

          .marquee-text {
            font-size: 0.8rem;
            letter-spacing: 0.14em;
          }

          .marquee::before,
          .marquee::after {
            width: 50px;
          }
        }
      `}</style>

      <section
        className="marquee"
        ref={marqueeRef}
      >
        <div className="marquee-track">
          {repeated.map((text, index) => (
            <div
              className="marquee-item"
              key={index}
            >
              <span className="marquee-text">
                {text}
              </span>

              <span className="marquee-dot" />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}